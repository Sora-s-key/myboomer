'use client';

import { useRoom } from "@/hooks/use-room";
import { RoomSidebar } from "./room-sidebar";
import { ChatView } from "./chat-view";
import { DisbandModal } from "./disband-modal";

export function ChatRoom() {
    const { room, isDisbanded } = useRoom();
    
    if (!room) return null;

    return (
        <div className="flex h-full w-full">
            <RoomSidebar room={room} />
            <div className="flex-1 flex flex-col">
                <ChatView room={room} />
            </div>
            <DisbandModal isOpen={isDisbanded} />
        </div>
    );
}
