import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Crown } from 'lucide-react';

const premiumFeatures = [
    "Unlimited private messages",
    "Friend requests",
    "Create polls in chatrooms",
    "Exclusive premium profile badge"
]

export function PremiumCard() {
  return (
    <Card className="glowing-border overflow-hidden border-primary/50">
        <div className="p-1">
            <div className="rounded-lg bg-card p-6">
                <div className="flex items-center gap-2 mb-2">
                    <Crown className="h-6 w-6 text-yellow-400" />
                    <CardTitle>Go Premium</CardTitle>
                </div>
                <CardDescription>Unlock exclusive features and stand out.</CardDescription>
                <ul className="my-6 space-y-3 text-sm">
                    {premiumFeatures.map(feature => (
                        <li key={feature} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-muted-foreground">{feature}</span>
                        </li>
                    ))}
                </ul>
                <Button className="w-full bg-gradient-to-r from-primary to-accent font-bold text-lg h-12">
                    Upgrade for $8.99/month
                </Button>
            </div>
        </div>
    </Card>
  );
}
