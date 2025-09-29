'use client';

import { Room } from "@/lib/types";
import { Message, Paperclip, Send, Smile, Info } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { TopicOfTheDay } from "./topic-of-the-day";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { format, formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { mockMessages } from "./mock-messages";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface ChatViewProps {
    room: Room;
}

export function ChatView({ room }: ChatViewProps) {
    const { user } = useAuth();
    
    // Add a mock whisper message for demonstration
    const messagesWithWhisper = [
        ...mockMessages,
        {
            id: 'msg-whisper-1',
            roomId: 'room-1',
            sender: {
                id: 'A1B2C3',
                displayName: 'AlexD',
                avatarUrl: 'https://picsum.photos/seed/1/200/200',
                isPremium: true,
            },
            recipientId: 'D4E5F6',
            text: "PS: That art exhibit sounds awesome, we should go!",
            timestamp: Date.now() - 1000 * 60,
            type: 'whisper' as const,
        }
    ];

    return (
        <div className="flex flex-1 flex-col bg-background h-screen">
            <header className="p-4">
                <TopicOfTheDay room={room} />
                <Alert className="mt-4 border-primary/50 bg-primary/10 text-primary-foreground">
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                        Use <code className="font-mono bg-card px-1 py-0.5 rounded">/mute [user]</code> to mute someone, or <code className="font-mono bg-card px-1 py-0.5 rounded">/ban [user]</code> to add a ban point. 5 points kicks them from the room!
                    </AlertDescription>
                </Alert>
            </header>
            <ScrollArea className="flex-1 p-4">
                <div className="space-y-6">
                    {messagesWithWhisper.map((msg, index) => {
                        const isCurrentUser = msg.sender.id === user?.id;
                        const isWhisper = msg.type === 'whisper';
                        
                        // Only show whispers if the current user is the sender or recipient
                        if (isWhisper && user && msg.recipientId !== user.id && msg.sender.id !== user.id) {
                            return null;
                        }

                        return (
                            <div key={index} className={cn("flex items-start gap-3", isCurrentUser && "flex-row-reverse")}>
                                <Avatar>
                                    <AvatarImage src={msg.sender.avatarUrl} />
                                    <AvatarFallback>{msg.sender.displayName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className={cn("max-w-xs md:max-w-md lg:max-w-lg", isCurrentUser && "text-right")}>
                                    <div className="flex items-center gap-2" style={{ flexDirection: isCurrentUser ? 'row-reverse' : 'row'}}>
                                        <span className="text-sm font-semibold">{isCurrentUser ? "You" : msg.sender.displayName}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                                        </span>
                                        {isWhisper && <span className="text-xs font-bold text-pink-400">({isCurrentUser ? `to ${room.members.find(m=>m.id === msg.recipientId)?.displayName}`: "private"})</span>}
                                    </div>
                                    <div className={cn(
                                        "mt-1 rounded-lg px-3 py-2", 
                                        isCurrentUser ? "bg-primary text-primary-foreground" : "bg-card",
                                        isWhisper && "bg-pink-900/50 border border-pink-600 text-pink-200"
                                    )}>
                                        <p>{msg.text}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </ScrollArea>
            <footer className="border-t border-border p-4">
                <div className="relative">
                    <Input placeholder="Type a message or command..." className="pr-24 bg-input border-border" />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <Button variant="ghost" size="icon"><Smile className="h-5 w-5 text-muted-foreground" /></Button>
                        <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5 text-muted-foreground" /></Button>
                        <Button size="sm"><Send className="h-4 w-4 mr-2"/>Send</Button>
                    </div>
                </div>
            </footer>
        </div>
    );
}
