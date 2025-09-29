import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from '@/lib/types';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface SettingsCardProps {
    user: User;
}

export function SettingsCard({ user }: SettingsCardProps) {

  const SocialScoreToggle = (
    <div className="flex items-center justify-between">
      <Label htmlFor="social-score" className={user.isPremium ? '' : 'text-muted-foreground/50'}>
        Enable Social Score
      </Label>
      <Switch
        id="social-score"
        checked={user.isPremium && user.socialScoreEnabled}
        disabled={!user.isPremium}
      />
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
      </CardHeader>
      <CardContent>
          {!user.isPremium ? (
             <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        {SocialScoreToggle}
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>This is a Premium feature.</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
          ) : (
            SocialScoreToggle
          )}
      </CardContent>
    </Card>
  );
}
