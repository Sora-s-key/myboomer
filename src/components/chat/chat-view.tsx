'use client';

import { Room } from "@/lib/types";
import { Message, Paperclip, Send, Smile } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { TopicOfTheDay } from "./topic-of-the-day";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { format, formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { EndorsementControls } from "./endorsement-controls";
import { mockMessages } from "./mock-messages";

interface ChatViewProps {
    room: Room;
}

export function ChatView({ room }: ChatViewProps) {
    const { user } = useAuth();
    
    return (
        <div className="flex flex-1 flex-col bg-background">
            <header className="border-b p-4">
                <TopicOfTheDay room={room} />
            </header>
            <ScrollArea className="flex-1 p-4">
                <div className="space-y-6">
                    {mockMessages.map((msg, index) => {
                        const isCurrentUser = msg.sender.id === user?.id;
                        return (
                            <div key={index} className={cn("flex items-start gap-3", isCurrentUser && "flex-row-reverse")}>
                                <Avatar>
                                    <AvatarImage src={msg.sender.avatarUrl} />
                                    <AvatarFallback>{msg.sender.displayName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className={cn("max-w-xs md:max-w-md lg:max-w-lg", isCurrentUser && "text-right")}>
                                    <div className="flex items-center gap-2" style={{ flexDirection: isCurrentUser ? 'row-reverse' : 'row'}}>
                                        <span className="text-sm font-semibold">{msg.sender.displayName}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                                        </span>
                                    </div>
                                    <div className={cn("mt-1 rounded-lg px-3 py-2", isCurrentUser ? "bg-primary text-primary-foreground" : "bg-card")}>
                                        <p>{msg.text}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </ScrollArea>
            <footer className="border-t p-4 space-y-4">
                <EndorsementControls room={room} />
                <div className="relative">
                    <Input placeholder="Type a message..." className="pr-24" />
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
