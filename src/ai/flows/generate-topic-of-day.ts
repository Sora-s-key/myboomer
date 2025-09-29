'use server';

/**
 * @fileOverview Generates a topic of the day for a chatroom using AI.
 *
 * - generateTopicOfTheDay - A function that generates the topic of the day.
 * - GenerateTopicOfTheDayInput - The input type for the generateTopicOfTheDay function.
 * - GenerateTopicOfTheDayOutput - The return type for the generateTopicOfTheDay function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTopicOfTheDayInputSchema = z.object({
  roomDescription: z
    .string()
    .describe('A description of the chat room and its members.'),
});
export type GenerateTopicOfTheDayInput = z.infer<
  typeof GenerateTopicOfTheDayInputSchema
>;

const GenerateTopicOfTheDayOutputSchema = z.object({
  topic: z.string().describe('A topic of the day for the chat room.'),
});
export type GenerateTopicOfTheDayOutput = z.infer<
  typeof GenerateTopicOfTheDayOutputSchema
>;

export async function generateTopicOfTheDay(
  input: GenerateTopicOfTheDayInput
): Promise<GenerateTopicOfTheDayOutput> {
  return generateTopicOfTheDayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTopicOfTheDayPrompt',
  input: {schema: GenerateTopicOfTheDayInputSchema},
  output: {schema: GenerateTopicOfTheDayOutputSchema},
  prompt: `You are an AI assistant helping to generate a topic of the day for a chatroom.\n\nThe chatroom is described as follows:\n\n{{{roomDescription}}}\n\nGenerate a single topic of the day that would be interesting and engaging for the members of this chatroom. The topic should be concise and suitable for sparking conversation.\n\nTopic:`,
});

const generateTopicOfTheDayFlow = ai.defineFlow(
  {
    name: 'generateTopicOfTheDayFlow',
    inputSchema: GenerateTopicOfTheDayInputSchema,
    outputSchema: GenerateTopicOfTheDayOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
