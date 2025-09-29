'use client';

import { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Room } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { findOrCreateRoom, getRoomState, leaveQueue, getQueueStatus as getServerQueueStatus, handleRoomDisband } from '@/lib/actions';

interface RoomContextType {
  room: Room | null;
  loading: boolean;
  error: string | null;
  isSearching: boolean;
  isDisbanded: boolean;
  queueStatus: { queuePosition: number | null; totalInQueue: number } | null;
  findRoom: (userId: string) => Promise<void>;
  leaveUserQueue: (userId: string) => Promise<void>;
}

export const RoomContext = createContext<RoomContextType | undefined>(undefined);

export function RoomProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [isDisbanded, setIsDisbanded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [queueStatus, setQueueStatus] = useState<{ queuePosition: number | null; totalInQueue: number } | null>(null);

  const findRoom = useCallback(async (userId: string) => {
    setIsSearching(true);
    setError(null);
    try {
      // We set isDisbanded to false as soon as user starts searching for a new room
      setIsDisbanded(false);
      const { roomId } = await findOrCreateRoom(userId);
      if (roomId) {
        const roomData = await getRoomState(roomId);
        setRoom(roomData);
        setQueueStatus(null);
      }
    } catch (e) {
      setError('Failed to find or create a room.');
      console.error(e);
    } finally {
      setIsSearching(false);
    }
  }, []);
  
  const leaveUserQueue = useCallback(async (userId: string) => {
    setIsSearching(true);
    try {
        await leaveQueue(userId);
        setQueueStatus(null);
    } catch(e) {
        setError("Failed to leave queue");
    } finally {
        setIsSearching(false);
    }
  }, []);

  const pollRoomAndQueueState = useCallback(async () => {
    if (!user) return;

    if (room) {
      // If we are in a room, check its state
      if (Date.now() >= room.expiresAt) {
        // Room has expired
        await handleRoomDisband(user.id, room.id);
        setRoom(null);
        setIsDisbanded(true);
      } else {
        // Room is still active, fetch updated state
        const roomData = await getRoomState(room.id);
        if (roomData) {
            setRoom(roomData);
        } else {
            // Room disappeared from server
            setRoom(null);
            setIsDisbanded(true);
        }
      }
    } else if (!isSearching) { // only poll queue if not actively searching
      // If not in a room, check queue status
      const status = await getServerQueueStatus(user.id);
      setQueueStatus(status);
      if (status.queuePosition !== null) {
          // If in queue, try to find a room
          const { roomId } = await findOrCreateRoom(user.id);
          if (roomId) {
              const roomData = await getRoomState(roomId);
              setRoom(roomData);
              setQueueStatus(null);
              setIsDisbanded(false);
          }
      }
    }
    setLoading(false);
  }, [user, room, isSearching]);


  useEffect(() => {
    setLoading(true);
    pollRoomAndQueueState(); // Initial check

    const interval = setInterval(pollRoomAndQueueState, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, [pollRoomAndQueueState]);

  return (
    <RoomContext.Provider value={{ room, loading, error, isSearching, isDisbanded, queueStatus, findRoom, leaveUserQueue }}>
      {children}
    </RoomContext.Provider>
  );
}
