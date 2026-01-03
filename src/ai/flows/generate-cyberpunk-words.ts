'use server';

/**
 * @fileOverview A flow to generate cyberpunk-themed words and phrases.
 *
 * - generateCyberpunkWord - A function that generates a cyberpunk word or phrase.
 * - GenerateCyberpunkWordInput - The input type for the generateCyberpunkWord function.
 * - GenerateCyberpunkWordOutput - The return type for the generateCyberpunkWord function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCyberpunkWordInputSchema = z.object({
  theme: z.string().optional().describe('Optional theme to guide word generation.'),
});
export type GenerateCyberpunkWordInput = z.infer<typeof GenerateCyberpunkWordInputSchema>;

const GenerateCyberpunkWordOutputSchema = z.object({
  word: z.string().describe('A cyberpunk-themed word or phrase.'),
});
export type GenerateCyberpunkWordOutput = z.infer<typeof GenerateCyberpunkWordOutputSchema>;

export async function generateCyberpunkWord(input: GenerateCyberpunkWordInput): Promise<GenerateCyberpunkWordOutput> {
  return generateCyberpunkWordFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCyberpunkWordPrompt',
  input: {schema: GenerateCyberpunkWordInputSchema},
  output: {schema: GenerateCyberpunkWordOutputSchema},
  prompt: `You are a cyberpunk word generator. Generate a word or phrase that fits the cyberpunk theme. Focus on words related to technology, dystopia, cybernetics, and neon-lit cityscapes. Optional theme: {{{theme}}}`,
});

const generateCyberpunkWordFlow = ai.defineFlow(
  {
    name: 'generateCyberpunkWordFlow',
    inputSchema: GenerateCyberpunkWordInputSchema,
    outputSchema: GenerateCyberpunkWordOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
