'use client';

import { useAuth } from '@/hooks/use-auth';
import { ProfileHeader } from '@/components/profile/profile-header';
import { ProfileDetailsForm } from '@/components/profile/profile-details-form';
import { EndorsementsCard } from '@/components/profile/endorsements-card';
import { PremiumCard } from '@/components/profile/premium-card';
import { SettingsCard } from '@/components/profile/settings-card';
import { Skeleton } from '@/components/ui/skeleton';
import { FindRoom } from '@/components/chat/find-room';
import { useRoom } from '@/hooks/use-room';
import { Countdown } from '@/components/countdown';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const { room } = useRoom();

  if (loading || !user) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-48 w-full" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="col-span-1 lg:col-span-2">
            <Skeleton className="h-96 w-full" />
          </div>
          <div className="col-span-1 space-y-6">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <ProfileHeader user={user} />
        
        <Separator />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <ProfileDetailsForm user={user} />
          </div>
          <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Join the Action</CardTitle>
                </CardHeader>
                <CardContent>
                    {room ? (
                        <div className="text-center">
                            <p className="text-muted-foreground">You are in a room!</p>
                            <p className="text-sm text-muted-foreground mt-2">Room disbands in</p>
                            <Countdown expiresAt={room.expiresAt} size="lg" />
                        </div>
                    ) : (
                        <FindRoom />
                    )}
                </CardContent>
            </Card>

            <EndorsementsCard endorsements={user.endorsements} />

            {!user.isPremium && <PremiumCard />}

            <SettingsCard user={user} />
          </div>
        </div>
      </div>
    </div>
  );
}
