'use client';

import { useRoom } from '@/hooks/use-room';
import { Countdown } from './countdown';
import { Logo } from './logo';
import { useAuth } from '@/hooks/use-auth';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ChevronDown, LogOut, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function AppHeader() {
    const { user, logout } = useAuth();
    const { room } = useRoom();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b bg-card px-4 sm:px-6">
            <Logo />
            <div className="flex items-center gap-4">
                {room && (
                    <div className="flex items-center gap-4 rounded-lg border border-dashed border-primary/50 bg-primary/10 px-4 py-2 text-center">
                        <p className="hidden text-sm text-muted-foreground sm:block">Room disbands in</p>
                        <Countdown expiresAt={room.expiresAt} size="md" />
                    </div>
                )}
                 {user && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-auto p-1">
                            <div className="flex items-center gap-2">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                                <AvatarFallback>
                                {user.displayName.charAt(0)}
                                </AvatarFallback>
                            </Avatar>
                            <div className="hidden flex-1 truncate text-left lg:block">
                                <p className="font-semibold">{user.displayName}</p>
                            </div>
                            <ChevronDown className="hidden h-4 w-4 text-muted-foreground lg:block" />
                            </div>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56" align="end">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => router.push('/profile')}>
                            <UserIcon className="mr-2 h-4 w-4" />
                            <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Log out</span>
                        </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </header>
    );
}
