'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRoom } from '@/hooks/use-room';
import { FindRoom } from '@/components/chat/find-room';
import { ChatRoom } from '@/components/chat/chat-room';
import { Loader2 } from 'lucide-react';

export default function ChatPage() {
  const { user, loading: authLoading } = useAuth();
  const { room, loading: roomLoading, error } = useRoom();

  const isLoading = authLoading || roomLoading;

  if (isLoading || !user) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
        <div className="flex h-full w-full items-center justify-center text-destructive">
            <p>Error: {error}</p>
        </div>
    );
  }

  return (
    <div className="h-full">
        {room ? <ChatRoom /> : <FindRoom />}
    </div>
  );
}
