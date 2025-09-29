'use client';

import { useState } from 'react';
import { Badge, Room } from "@/lib/types";
import { Award, Crown, Loader2, Send, Shield, Smile } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { giveEndorsement } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface EndorsementControlsProps {
    room: Room;
}

const badgeDetails: { [key in Badge]: { icon: React.ElementType; name: string } } = {
  Royalty: { icon: Crown, name: 'Royalty' },
  Comedy: { icon: Smile, name: 'Comedy' },
  Stylish: { icon: Award, name: 'Stylish' },
  Brave: { icon: Shield, name: 'Brave' },
};

export function EndorsementControls({ room }: EndorsementControlsProps) {
    const { user } = useAuth();
    const { toast } = useToast();
    const [selectedUser, setSelectedUser] = useState<string | null>(null);
    const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const otherUsers = room.members.filter(m => m.id !== user?.id);

    const handleGiveEndorsement = async () => {
        if (!user || !selectedUser || !selectedBadge) {
            toast({
                variant: 'destructive',
                title: 'Incomplete Selection',
                description: 'Please select a user and a badge to give an endorsement.',
            });
            return;
        }
        
        setIsSubmitting(true);
        try {
            await giveEndorsement(user.id, selectedUser, selectedBadge);
            toast({
                title: 'Endorsement Given!',
                description: `You've given the ${selectedBadge} badge.`,
            });
            setSelectedUser(null);
            setSelectedBadge(null);
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not give endorsement. Please try again.',
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Card className="bg-card/50">
            <CardHeader className="p-3">
                <CardTitle className="text-base">Endorsements</CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-2">
                <Select onValueChange={(value) => setSelectedUser(value)} value={selectedUser || ""}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select User" />
                    </SelectTrigger>
                    <SelectContent>
                        {otherUsers.map(member => (
                            <SelectItem key={member.id} value={member.id}>{member.displayName}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select onValueChange={(value: Badge) => setSelectedBadge(value)} value={selectedBadge || ""}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Badge" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.entries(badgeDetails).map(([key, {icon: Icon, name}]) => (
                            <SelectItem key={key} value={key}>
                                <div className="flex items-center gap-2">
                                    <Icon className="h-4 w-4"/> {name}
                                </div>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Button onClick={handleGiveEndorsement} disabled={!selectedUser || !selectedBadge || isSubmitting} className="w-full">
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4" />}
                    <span className="ml-2">Give Endorsement</span>
                </Button>
            </CardContent>
        </Card>
    );
}
