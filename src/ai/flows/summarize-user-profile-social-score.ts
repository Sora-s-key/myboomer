'use server';

/**
 * @fileOverview Summarizes a user's profile and chat activity for social scoring.
 *
 * This file defines a Genkit flow that takes user profile information and chat activity as input,
 * summarizes it using an AI prompt, and returns a summary suitable for calculating a social score.
 *
 * @exports summarizeUserProfileForSocialScore - The main function to trigger the summarization flow.
 * @exports SummarizeUserProfileForSocialScoreInput - The input type for the summarizeUserProfileForSocialScore function.
 * @exports SummarizeUserProfileForSocialScoreOutput - The output type for the summarizeUserProfileForSocialScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUserProfileForSocialScoreInputSchema = z.object({
  profileInformation: z
    .string()
    .describe('Detailed information about the user profile.'),
  chatActivity: z.string().describe('The latest chat activity of the user.'),
});
export type SummarizeUserProfileForSocialScoreInput = z.infer<
  typeof SummarizeUserProfileForSocialScoreInputSchema
>;

const SummarizeUserProfileForSocialScoreOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the user profile and chat activity, suitable for social scoring.'
    ),
});
export type SummarizeUserProfileForSocialScoreOutput = z.infer<
  typeof SummarizeUserProfileForSocialScoreOutputSchema
>;

export async function summarizeUserProfileForSocialScore(
  input: SummarizeUserProfileForSocialScoreInput
): Promise<SummarizeUserProfileForSocialScoreOutput> {
  return summarizeUserProfileForSocialScoreFlow(input);
}

const summarizeUserProfilePrompt = ai.definePrompt({
  name: 'summarizeUserProfilePrompt',
  input: {schema: SummarizeUserProfileForSocialScoreInputSchema},
  output: {schema: SummarizeUserProfileForSocialScoreOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing a user's profile information and chat activity.

  Your summary should be concise and focus on aspects relevant to social scoring, such as user interests, communication style, and community engagement.

  Profile Information: {{{profileInformation}}}

  Chat Activity: {{{chatActivity}}}

  Provide a summary that captures the essence of the user's online persona.`,
});

const summarizeUserProfileForSocialScoreFlow = ai.defineFlow(
  {
    name: 'summarizeUserProfileForSocialScoreFlow',
    inputSchema: SummarizeUserProfileForSocialScoreInputSchema,
    outputSchema: SummarizeUserProfileForSocialScoreOutputSchema,
  },
  async input => {
    const {output} = await summarizeUserProfilePrompt(input);
    return output!;
  }
);
