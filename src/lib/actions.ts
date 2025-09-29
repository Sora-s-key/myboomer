'use server';

import { revalidatePath } from 'next/cache';
import { serverState, mockUsers } from './mock-data';
import type { User, Interest, Room } from './types';
import { generateTopicOfTheDay } from '@/ai/flows/generate-topic-of-day';

// --- AUTH ACTIONS ---

export async function getUser(userId: string): Promise<User | null> {
  return serverState.users.get(userId) || null;
}

const generateUserId = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export async function createUser(data: {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  displayName: string;
  zipCode: string;
  interestsList?: string[];
  interestsFreeText?: string;
}): Promise<User | null> {
    if (Array.from(serverState.users.values()).some(u => u.email === data.email)) {
        throw new Error("A user with this email already exists.");
    }
    
    const newId = generateUserId();
    const newUser: User = {
        id: newId,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        dateOfBirth: data.dateOfBirth,
        displayName: data.displayName,
        zipCode: data.zipCode,
        interests: {
            list: (data.interestsList as Interest[]) || [],
            freeText: data.interestsFreeText || '',
        },
        avatarUrl: `https://picsum.photos/seed/${newId}/200/200`,
        joinedAt: new Date().toISOString().split('T')[0],
        isPremium: false,
        socialScoreEnabled: false,
        endorsements: { Royalty: 0, Comedy: 0, Stylish: 0, Brave: 0 }
    };

    serverState.users.set(newId, newUser);
    return newUser;
}


export async function logoutUser(userId: string) {
  // In a real app, this would invalidate a session.
  // Here, we just log it.
  console.log(`User ${userId} logged out.`);
  return { success: true };
}

// --- PROFILE ACTIONS ---

export async function updateUserProfile(userId: string, data: Partial<User>) {
    const user = serverState.users.get(userId);
    if (!user) {
        throw new Error("User not found");
    }

    const updatedUser = { ...user, ...data };
    serverState.users.set(userId, updatedUser);

    revalidatePath('/profile');
    revalidatePath('/chat');

    return updatedUser;
}

// --- CHAT & QUEUE ACTIONS ---

const CREATION_THRESHOLD = 3;
const MAX_ROOM_SIZE = 10;
const ROOM_LIFESPAN_MINUTES = 5;

// Utility to find a room a user is in
const findUserRoom = (userId: string): Room | undefined => {
  return Array.from(serverState.rooms.values()).find(r => r.members.some(m => m.id === userId));
}

// Clean up expired rooms
const cleanupExpiredRooms = () => {
  const now = new Date();
  for (const [roomId, room] of serverState.rooms.entries()) {
    if (room.expiresAt < now.getTime()) {
      serverState.rooms.delete(roomId);
    }
  }
};

const getNextExpiryTime = () => {
    const now = new Date();
    const minutes = now.getMinutes();
    const nextSlot = Math.ceil((minutes + 1) / ROOM_LIFESPAN_MINUTES) * ROOM_LIFESPAN_MINUTES;
    const expiry = new Date();
    expiry.setMinutes(nextSlot, 0, 0);

    // If the next slot is in the next hour
    if (nextSlot >= 60) {
        expiry.setHours(expiry.getHours() + 1, nextSlot - 60, 0, 0);
    }

    return expiry.getTime();
}

export async function findOrCreateRoom(userId: string): Promise<{ roomId: string | null; queuePosition: number | null }> {
  cleanupExpiredRooms();

  const currentUser = serverState.users.get(userId);
  if (!currentUser) {
    // Should not happen if user is logged in
    return { roomId: null, queuePosition: null };
  }

  // 1. Check if user is already in a room
  const existingRoom = findUserRoom(userId);
  if (existingRoom) {
    return { roomId: existingRoom.id, queuePosition: null };
  }

  // Add user to queue if not already there
  if (!serverState.queue.includes(userId)) {
      serverState.queue.push(userId);
  }

  // Special logic for mock users to ensure they are together for testing
  const isMockUser = mockUsers.some(u => u.id === userId);
  if (isMockUser) {
    mockUsers.forEach(mockUser => {
      if (mockUser.id !== userId && !serverState.queue.includes(mockUser.id) && !findUserRoom(mockUser.id)) {
        serverState.queue.push(mockUser.id);
      }
    });
  }

  // 2. Try to assign to an existing, non-full room
  const availableRoom = Array.from(serverState.rooms.values()).find(
    r => r.members.length < MAX_ROOM_SIZE
  );

  if (availableRoom) {
    if (!availableRoom.members.some(m => m.id === userId)) {
      availableRoom.members.push(currentUser);
      serverState.queue = serverState.queue.filter(id => id !== userId);
      revalidatePath('/chat');
      return { roomId: availableRoom.id, queuePosition: null };
    }
  }

  // 3. If queue is large enough, create a new room
  if (serverState.queue.length >= CREATION_THRESHOLD) {
    const now = Date.now();
    const newRoomId = `room-${now}`;
    
    // Take up to MAX_ROOM_SIZE users from the queue for the new room
    const usersForNewRoom = serverState.queue.splice(0, Math.min(serverState.queue.length, CREATION_THRESHOLD));
    const roomMembers = usersForNewRoom.map(id => serverState.users.get(id)!).filter(Boolean);

    if (roomMembers.length > 0) {
        const topicResult = await generateTopicOfTheDay({ roomDescription: "A new chat room for people interested in technology, movies, music, and more." });

        const newRoom: Room = {
          id: newRoomId,
          members: roomMembers,
          createdAt: now,
          expiresAt: getNextExpiryTime(),
          topic: topicResult.topic
        };

        serverState.rooms.set(newRoomId, newRoom);
        revalidatePath('/chat');

        if (roomMembers.some(m => m.id === userId)) {
          return { roomId: newRoom.id, queuePosition: null };
        }
    }
  }
  
  // 4. If nothing else, user remains in queue
  const queuePosition = serverState.queue.indexOf(userId) + 1;
  revalidatePath('/chat');
  return { roomId: null, queuePosition: queuePosition > 0 ? queuePosition : null };
}

export async function getRoomState(roomId: string): Promise<Room | null> {
  const room = serverState.rooms.get(roomId);
  if (!room) return null;

  // Check for expiry
  if (Date.now() > room.expiresAt) {
    serverState.rooms.delete(roomId);
    return null;
  }
  return room;
}

export async function leaveQueue(userId: string) {
    serverState.queue = serverState.queue.filter(id => id !== userId);
    revalidatePath('/chat');
}

export async function getQueueStatus(userId: string): Promise<{queuePosition: number | null, totalInQueue: number}> {
    const queuePosition = serverState.queue.includes(userId) ? serverState.queue.indexOf(userId) + 1 : null;
    return { queuePosition, totalInQueue: serverState.queue.length };
}

// This would be called by a client that detects its room is expired.
export async function handleRoomDisband(userId: string, roomId: string) {
    const room = serverState.rooms.get(roomId);
    if (room && Date.now() > room.expiresAt) {
        serverState.rooms.delete(roomId);
    }
    // Re-queue the user
    if (!serverState.queue.includes(userId)) {
        serverState.queue.push(userId);
    }
    revalidatePath('/chat');
    return { success: true };
}

export async function giveEndorsement(fromUserId: string, toUserId: string, badge: string) {
    const toUser = serverState.users.get(toUserId);
    if(toUser) {
        // @ts-ignore
        toUser.endorsements[badge]++;
        serverState.users.set(toUserId, toUser);
        revalidatePath('/profile');
        revalidatePath('/chat');
    }
}
