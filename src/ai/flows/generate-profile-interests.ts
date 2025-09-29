'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate profile interests based on user input.
 *
 * The flow takes user profile information as input and uses an AI model to suggest potential interests.
 * It exports the GenerateProfileInterestsInput and GenerateProfileInterestsOutput types, as well as the generateProfileInterests function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfileInterestsInputSchema = z.object({
  firstName: z.string().describe('The first name of the user.'),
  lastName: z.string().describe('The last name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  dateOfBirth: z.string().describe('The date of birth of the user (YYYY-MM-DD).'),
  zipCode: z.string().describe('The zip code of the user.'),
});
export type GenerateProfileInterestsInput = z.infer<
  typeof GenerateProfileInterestsInputSchema
>;

const GenerateProfileInterestsOutputSchema = z.object({
  suggestedInterests: z
    .array(z.string())
    .describe('A list of suggested interests for the user.'),
});
export type GenerateProfileInterestsOutput = z.infer<
  typeof GenerateProfileInterestsOutputSchema
>;

export async function generateProfileInterests(
  input: GenerateProfileInterestsInput
): Promise<GenerateProfileInterestsOutput> {
  return generateProfileInterestsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfileInterestsPrompt',
  input: {schema: GenerateProfileInterestsInputSchema},
  output: {schema: GenerateProfileInterestsOutputSchema},
  prompt: `Based on the following user information, suggest a list of potential interests for the user.

First Name: {{{firstName}}}
Last Name: {{{lastName}}}
Email: {{{email}}}
Date of Birth: {{{dateOfBirth}}}
Zip Code: {{{zipCode}}}

Please provide a list of relevant interests that the user might have, based on this information, such as technology, movies, music, art & design, gaming, travel, food, sports, etc. Return the interests as a JSON array of strings.
`,
});

const generateProfileInterestsFlow = ai.defineFlow(
  {
    name: 'generateProfileInterestsFlow',
    inputSchema: GenerateProfileInterestsInputSchema,
    outputSchema: GenerateProfileInterestsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
