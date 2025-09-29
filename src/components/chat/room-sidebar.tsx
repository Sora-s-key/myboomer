'use client';

import { Room } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Crown } from "lucide-react";
import { Separator } from "../ui/separator";
import { Countdown } from "../countdown";
import { ScrollArea } from "../ui/scroll-area";

interface RoomSidebarProps {
    room: Room;
}

export function RoomSidebar({ room }: RoomSidebarProps) {
    return (
        <aside className="w-72 flex-col border-r bg-card p-4 hidden md:flex">
            <div className="space-y-1 text-center">
                <p className="text-sm font-medium text-muted-foreground">Room ID</p>
                <p className="font-mono text-xs text-foreground bg-secondary rounded px-2 py-1 inline-block">{room.id}</p>
            </div>

            <Separator className="my-4" />

            <div className="text-center">
                <p className="text-sm font-medium text-muted-foreground">Room disbands in</p>
                <Countdown expiresAt={room.expiresAt} size="lg" />
            </div>

            <Separator className="my-4" />

            <div>
                <h3 className="mb-2 text-sm font-semibold text-muted-foreground px-2">Members ({room.members.length}/{10})</h3>
                <ScrollArea className="h-full">
                    <ul className="space-y-2 pr-2">
                        {room.members.map(member => (
                            <li key={member.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-secondary">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={member.avatarUrl} alt={member.displayName} />
                                    <AvatarFallback>{member.displayName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 truncate">
                                    <p className="text-sm font-medium truncate">{member.displayName}</p>
                                </div>
                                {member.isPremium && <Crown className="h-4 w-4 text-yellow-400" />}
                            </li>
                        ))}
                    </ul>
                </ScrollArea>
            </div>
        </aside>
    );
}
