import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge as BadgeType, Endorsements } from '@/lib/types';
import { Crown, Heart, Shield, Clapperboard, Award, Smile } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EndorsementsCardProps {
  endorsements: Endorsements;
}

const badgeDetails: { [key in BadgeType]: { icon: React.ElementType; color: string, name: string } } = {
  Royalty: { icon: Crown, color: 'text-yellow-400', name: 'Royalty' },
  Comedy: { icon: Smile, color: 'text-green-400', name: 'Comedy' },
  Stylish: { icon: Award, color: 'text-blue-400', name: 'Stylish' },
  Brave: { icon: Shield, color: 'text-red-400', name: 'Brave' },
};


export function EndorsementsCard({ endorsements }: EndorsementsCardProps) {
  const totalEndorsements = Object.values(endorsements).reduce((acc, count) => acc + count, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Endorsements</CardTitle>
      </CardHeader>
      <CardContent>
        {totalEndorsements > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(endorsements).map(([badge, count]) => {
                const details = badgeDetails[badge as BadgeType];
                return (
                    <div key={badge} className="flex items-center gap-3 rounded-md bg-secondary p-3">
                        <details.icon className={cn("h-6 w-6", details.color)} />
                        <div>
                            <p className="font-semibold">{details.name}</p>
                            <p className="text-sm text-muted-foreground">{count} given</p>
                        </div>
                    </div>
                );
            })}
          </div>
        ) : (
          <p className="text-sm text-center py-4 text-muted-foreground">No endorsements received yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
