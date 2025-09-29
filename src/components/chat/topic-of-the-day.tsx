import { Room } from "@/lib/types";
import { Lightbulb } from "lucide-react";

interface TopicOfTheDayProps {
    room: Room;
}

export function TopicOfTheDay({ room }: TopicOfTheDayProps) {
    return (
        <div className="flex items-center gap-3">
            <Lightbulb className="h-5 w-5 text-yellow-400" />
            <p className="text-sm text-muted-foreground">
                Topic of the Day: <span className="font-semibold text-foreground">{room.topic}</span>
            </p>
        </div>
    );
}
