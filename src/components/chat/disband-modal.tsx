'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/hooks/use-auth";
import { useRoom } from "@/hooks/use-room";
import { Loader2 } from "lucide-react";

interface DisbandModalProps {
    isOpen: boolean;
}

export function DisbandModal({ isOpen }: DisbandModalProps) {
    const { user } = useAuth();
    const { findRoom, isSearching } = useRoom();

    const handleRequeue = () => {
        if(user) {
            findRoom(user.id);
        }
    }

    return (
        <AlertDialog open={isOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>This room has been disbanded</AlertDialogTitle>
                    <AlertDialogDescription>
                        The 2-minute timer has expired. You can find a new room to continue chatting.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onClick={handleRequeue} disabled={isSearching}>
                        {isSearching && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Find a Chatroom
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
