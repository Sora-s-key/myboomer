import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function FriendsPage() {
  return (
    <div className="flex h-full items-center justify-center bg-background p-8">
        <Card className="w-full max-w-lg text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                    <Users className="h-10 w-10 text-primary" />
                </div>
            </CardHeader>
            <CardContent>
                <CardTitle className="text-2xl">Friends</CardTitle>
                <p className="text-muted-foreground mt-2">
                    This feature is coming soon! Premium users will be able to send and manage friend requests here.
                </p>
            </CardContent>
        </Card>
    </div>
  );
}
