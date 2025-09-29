import { User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Crown } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import Image from 'next/image';

interface ProfileHeaderProps {
  user: User;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-32 md:h-48 w-full">
         <Image 
            src="https://picsum.photos/seed/header/1200/400" 
            alt="Profile banner"
            fill
            style={{ objectFit: 'cover' }}
            data-ai-hint="abstract background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
      <CardContent className="p-4 sm:p-6">
        <div className="relative flex flex-col sm:flex-row sm:items-end">
            <div className="-mt-16 sm:-mt-20">
                <Avatar className="h-24 w-24 border-4 border-background sm:h-32 sm:w-32">
                    <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                    <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
            <div className="mt-2 sm:ml-6 flex-1">
                <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold font-headline sm:text-3xl">{user.displayName}</h1>
                    {user.isPremium && (
                        <Badge variant="default" className="bg-gradient-to-r from-purple-500 to-indigo-600 border-none">
                            <Crown className="mr-1 h-3 w-3" />
                            Premium
                        </Badge>
                    )}
                </div>
                <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <div className="mt-4 sm:mt-0 text-left sm:text-right text-sm text-muted-foreground space-y-1">
                <p>User ID: <span className="font-mono text-foreground">{user.id}</span></p>
                <p>Joined: {format(parseISO(user.joinedAt), "MMMM yyyy")}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
