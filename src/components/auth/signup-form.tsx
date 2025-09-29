'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Calendar as CalendarIcon, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { interestsList, type Interest } from '@/lib/types';
import { createUser } from '@/lib/actions';
import { generateProfileInterests } from '@/ai/flows/generate-profile-interests';

const signupSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters.' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  displayName: z.string().min(3, { message: 'Display name must be at least 3 characters.' }),
  zipCode: z.string().regex(/^\d{5}$/, { message: 'Please enter a valid 5-digit zip code.' }),
  dateOfBirth: z.date({ required_error: 'A date of birth is required.' }),
  interestsList: z.array(z.string()).optional(),
  interestsFreeText: z.string().max(150, { message: 'Description cannot exceed 150 words.' }).optional(),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export function SignupForm() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      interestsList: [],
      interestsFreeText: '',
    },
  });

  const handleGenerateInterests = async () => {
    const { firstName, lastName, email, dateOfBirth, zipCode } = form.getValues();
    if (firstName && lastName && email && dateOfBirth && zipCode) {
      setIsGenerating(true);
      try {
        const result = await generateProfileInterests({
            firstName,
            lastName,
            email,
            dateOfBirth: format(dateOfBirth, 'yyyy-MM-dd'),
            zipCode,
        });
        const suggested = result.suggestedInterests.filter(interest => 
            interestsList.includes(interest as Interest)
        ) as Interest[];
        
        form.setValue('interestsList', suggested);
        toast({
          title: 'Interests Generated!',
          description: 'We\'ve suggested some interests for you.',
        });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: 'Could not generate interests. Please try again.',
        });
      } finally {
        setIsGenerating(false);
      }
    } else {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please fill out your personal details before generating interests.',
        });
    }
  };


  async function onSubmit(data: SignupFormValues) {
    setIsSubmitting(true);
    try {
      const newUser = await createUser({
        ...data,
        dateOfBirth: format(data.dateOfBirth, 'yyyy-MM-dd'),
      });
      if (newUser) {
        await login(newUser.id);
        toast({
          title: 'Account Created!',
          description: "Welcome to Vortex Chat. You're now logged in.",
        });
        router.push('/profile');
      } else {
        throw new Error('User creation failed.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: (error as Error).message || 'Could not create your account. Please try again.',
      });
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem> <FormLabel>First Name</FormLabel> <FormControl> <Input placeholder="John" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
          <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem> <FormLabel>Last Name</FormLabel> <FormControl> <Input placeholder="Doe" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        </div>
        <FormField control={form.control} name="email" render={({ field }) => ( <FormItem> <FormLabel>Email</FormLabel> <FormControl> <Input placeholder="you@example.com" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <FormField control={form.control} name="displayName" render={({ field }) => ( <FormItem> <FormLabel>Display Name</FormLabel> <FormControl> <Input placeholder="JohnD" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField control={form.control} name="zipCode" render={({ field }) => ( <FormItem> <FormLabel>Zip Code</FormLabel> <FormControl> <Input placeholder="90210" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
          <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date of Birth</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button variant="outline" className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date('1900-01-01')} initialFocus />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}/>
        </div>
        
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">Interests</h3>
                <Button type="button" variant="ghost" size="sm" onClick={handleGenerateInterests} disabled={isGenerating}>
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Suggest
                </Button>
            </div>
            <FormField control={form.control} name="interestsFreeText" render={({ field }) => (
                <FormItem>
                    <FormLabel className="sr-only">Interests Description</FormLabel>
                    <FormControl>
                        <Textarea placeholder="Describe your interests in a few words..." className="resize-none" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )} />
        </div>
        
        <FormField
          control={form.control}
          name="interestsList"
          render={() => (
            <FormItem>
              <div className="grid grid-cols-2 gap-4">
                {interestsList.map((item) => (
                  <FormField
                    key={item}
                    control={form.control}
                    name="interestsList"
                    render={({ field }) => {
                      return (
                        <FormItem key={item} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item])
                                  : field.onChange(field.value?.filter((value) => value !== item));
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{item}</FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Account
        </Button>
      </form>
    </Form>
  );
}
