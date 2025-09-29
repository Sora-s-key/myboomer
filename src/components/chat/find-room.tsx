'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { useRoom } from '@/hooks/use-room';
import { Loader2, LogIn, LogOut } from 'lucide-react';

export function FindRoom() {
  const { user } = useAuth();
  const { findRoom, leaveUserQueue, isSearching, queueStatus } = useRoom();

  const handleFindClick = () => {
    if (user) {
      findRoom(user.id);
    }
  };
  
  const handleLeaveClick = () => {
    if (user) {
      leaveUserQueue(user.id);
    }
  };

  const inQueue = queueStatus && queueStatus.queuePosition !== null;

  return (
    <div className="flex h-full w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Find a Chatroom</CardTitle>
          <CardDescription>
            {inQueue ? "You are in the queue. We'll place you in a room shortly." : "Ready to chat? Jump into a room and meet new people."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSearching && !inQueue && (
            <div className="flex flex-col items-center justify-center space-y-2 p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Finding a room...</p>
            </div>
          )}
          {inQueue && (
            <div className="my-4 rounded-lg border bg-secondary p-4">
                <p className="text-muted-foreground">Your position in queue</p>
                <p className="text-4xl font-bold text-primary">{queueStatus.queuePosition}</p>
                <p className="text-xs text-muted-foreground">out of {queueStatus.totalInQueue} users</p>
            </div>
          )}
          
          {!isSearching && !inQueue && (
            <Button size="lg" className="w-full" onClick={handleFindClick}>
              <LogIn className="mr-2 h-5 w-5" />
              Find a Chatroom
            </Button>
          )}

          {inQueue && (
             <Button size="lg" variant="outline" className="w-full" onClick={handleLeaveClick} disabled={isSearching}>
              {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <LogOut className="mr-2 h-5 w-5" />}
              Leave Queue
            </Button>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
