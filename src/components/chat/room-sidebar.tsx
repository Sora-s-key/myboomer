'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { useRoom } from '@/hooks/use-room';
import { Logo } from '../logo';
import { Countdown } from '../countdown';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { MessageSquare, Users, User as UserIcon, Crown, Bot } from 'lucide-react';
import { EndorsementControls } from './endorsement-controls';
import { Button } from '../ui/button';

const navItems = [
  { href: '/chat', icon: MessageSquare, label: 'Chat' },
  { href: '/friends', icon: Users, label: 'Friends' },
  { href: '/profile', icon: UserIcon, label: 'Profile' },
];

export function RoomSidebar() {
    const pathname = usePathname();
    const { user } = useAuth();
    const { room } = useRoom();

    return (
        <aside className="w-72 flex-col bg-card p-4 hidden md:flex h-screen">
            <div className="px-2 pb-4">
                <Logo />
            </div>

            <nav className="space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            'flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-primary/20',
                            pathname.startsWith(item.href) && 'bg-primary text-primary-foreground hover:bg-primary/90'
                        )}
                    >
                        <item.icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <Separator className="my-4" />

            {room && (
                <div className="flex-1 flex flex-col min-h-0 space-y-4">
                    {/* Room Members */}
                    <div className="flex-1 flex flex-col min-h-0">
                        <h3 className="mb-2 text-sm font-semibold text-muted-foreground px-2 flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            Room Members ({room?.members.length || 0}/{10})
                        </h3>
                        <ScrollArea className="flex-1 pr-2">
                            <ul className="space-y-2">
                                {room?.members.map(member => (
                                    <li key={member.id} className="flex items-center gap-3 p-2 rounded-md">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={member.avatarUrl} alt={member.displayName} />
                                            <AvatarFallback>{member.displayName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 truncate">
                                            <p className="text-sm font-medium truncate flex items-center gap-1.5">
                                                {member.displayName}
                                                {member.isPremium && <Crown className="h-4 w-4 text-yellow-400" />}
                                            </p>
                                            <p className="text-xs text-muted-foreground font-mono">ID: {member.id}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </ScrollArea>
                    </div>

                    {/* Room Info */}
                    <Card className="bg-card/50">
                        <CardContent className="p-3 space-y-2 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Room disbands in:</span>
                                <Countdown expiresAt={room.expiresAt} size="md" />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground"># Room ID:</span>
                                <span className="font-mono text-xs">{room.id}</span>
                            </div>
                             {!user?.isPremium && (
                                <Button variant="premium" size="sm" className="w-full mt-2">
                                    <Crown className="h-4 w-4 mr-2" />
                                    Go Premium
                                </Button>
                             )}
                        </CardContent>
                    </Card>

                    {/* Endorsements */}
                    <EndorsementControls room={room} />
                    
                    {/* Chat Commands */}
                    <Card className="bg-card/50">
                        <CardHeader className="p-3">
                            <CardTitle className="text-base flex items-center gap-2"><Bot className="h-5 w-5"/>Chat Commands</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 pt-0 text-xs text-muted-foreground space-y-1 font-mono">
                            <p><span className="text-foreground">/w [user]</span> - Whisper</p>
                            <p><span className="text-foreground">/mute [user]</span> - Mute</p>
                            <p><span className="text-foreground">/ban [user]</span> - Ban</p>
                        </CardContent>
                    </Card>

                </div>
            )}
        </aside>
    );
}
