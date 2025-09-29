import { Message } from "@/lib/types";

export const mockMessages: Message[] = [
    {
        id: 'msg-1',
        roomId: 'room-1',
        sender: {
            id: 'A1B2C3',
            displayName: 'AlexD',
            avatarUrl: 'https://picsum.photos/seed/1/200/200',
            isPremium: true,
        },
        text: "Hey everyone! What's the plan for the weekend?",
        timestamp: Date.now() - 1000 * 60 * 5,
        type: 'public',
    },
    {
        id: 'msg-2',
        roomId: 'room-1',
        sender: {
            id: 'D4E5F6',
            displayName: 'B-Smith',
            avatarUrl: 'https://picsum.photos/seed/2/200/200',
            isPremium: false,
        },
        text: "Not sure yet! Thinking of checking out that new art exhibit downtown.",
        timestamp: Date.now() - 1000 * 60 * 4,
        type: 'public',
    },
    {
        id: 'msg-3',
        roomId: 'room-1',
        sender: {
            id: 'G7H8I9',
            displayName: 'ChuckB',
            avatarUrl: 'https://picsum.photos/seed/3/200/200',
            isPremium: false,
        },
        text: "I'm probably just going to fire up the grill. Anyone a fan of BBQ?",
        timestamp: Date.now() - 1000 * 60 * 3,
        type: 'public',
    },
    {
        id: 'msg-4',
        roomId: 'room-1',
        sender: {
            id: 'A1B2C3',
            displayName: 'AlexD',
            avatarUrl: 'https://picsum.photos/seed/1/200/200',
            isPremium: true,
        },
        text: "Oh, an art exhibit sounds cool! BBQ also sounds amazing right now though, haha.",
        timestamp: Date.now() - 1000 * 60 * 2,
        type: 'public',
    },
];
