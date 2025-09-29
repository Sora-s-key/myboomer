'use client';

import { Room, User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Crown, Users, LogOut, MessageSquare, User as UserIcon } from "lucide-react";
import { Separator } from "../ui/separator";
import { Countdown } from "../countdown";
import { ScrollArea } from "../ui/scroll-area";
import { useRoom } from "@/hooks/use-room";
import { Logo } from "../logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

const navItems = [
  { href: '/profile', icon: UserIcon, label: 'Profile' },
  { href: '/chat', icon: MessageSquare, label: 'Chat' },
  { href: '/friends', icon: Users, label: 'Friends' },
];

export function RoomSidebar() {
    const { room } = useRoom();
    const { user } = useAuth();
    const pathname = usePathname();

    return (
        <aside className="w-72 flex-col border-r bg-card p-4 hidden md:flex">
             <div className="px-2 pb-4">
                <Logo className="!hidden" />
            </div>

            <nav className="space-y-2">
                {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center gap-3 rounded-md px-4 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
                    pathname === item.href &&
                        'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                </Link>
                ))}
            </nav>

            <Separator className="my-4" />

            {room && (
                <>
                    <div className="text-center">
                        <p className="text-sm font-medium text-muted-foreground">Room disbands in</p>
                        <Countdown expiresAt={room.expiresAt} size="lg" />
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-1 text-center">
                        <p className="text-sm font-medium text-muted-foreground">Room ID</p>
                        <p className="font-mono text-xs text-foreground bg-secondary rounded px-2 py-1 inline-block">{room.id}</p>
                    </div>

                    <Separator className="my-4" />
                </>
            )}


            <div className="flex-1 flex flex-col min-h-0">
                <h3 className="mb-2 text-sm font-semibold text-muted-foreground px-2 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Room Members ({room?.members.length || 0}/{10})
                </h3>
                <ScrollArea className="flex-1 pr-2">
                    <ul className="space-y-2">
                        {room?.members.map(member => (
                            <li key={member.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-secondary">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={member.avatarUrl} alt={member.displayName} />
                                    <AvatarFallback>{member.displayName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 truncate">
                                    <p className="text-sm font-medium truncate">{member.displayName}</p>
                                    <p className="text-xs text-muted-foreground">ID: {member.id}</p>
                                </div>
                                {member.isPremium && <Crown className="h-4 w-4 text-yellow-400" />}
                            </li>
                        ))}
                         {(!room || room.members.length === 0) && (
                             <p className="text-sm text-muted-foreground text-center py-4">No one else is here yet.</p>
                         )}
                    </ul>
                </ScrollArea>
            </div>
        </aside>
    );
}
