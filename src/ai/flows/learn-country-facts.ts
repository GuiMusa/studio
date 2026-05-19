'use server';
/**
 * @fileOverview A Genkit flow for generating an interesting and unusual fact about a given country.
 *
 * - learnCountryFacts - A function that generates a fun fact about a country.
 * - LearnCountryFactsInput - The input type for the learnCountryFacts function.
 * - LearnCountryFactsOutput - The return type for the learnCountryFacts function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LearnCountryFactsInputSchema = z.object({
  countryName: z.string().describe('The name of the country for which to generate a fact.'),
});
export type LearnCountryFactsInput = z.infer<typeof LearnCountryFactsInputSchema>;

const LearnCountryFactsOutputSchema = z.object({
  fact: z.string().describe('An interesting and unusual fact about the country.'),
});
export type LearnCountryFactsOutput = z.infer<typeof LearnCountryFactsOutputSchema>;

export async function learnCountryFacts(input: LearnCountryFactsInput): Promise<LearnCountryFactsOutput> {
  return learnCountryFactsFlow(input);
}

const learnCountryFactsPrompt = ai.definePrompt({
  name: 'learnCountryFactsPrompt',
  input: { schema: LearnCountryFactsInputSchema },
  output: { schema: LearnCountryFactsOutputSchema },
  prompt: 'Generate one highly interesting, unusual, and little-known fact about the country "{{{countryName}}}". Do not include any introductory or concluding phrases, just the fact itself. The fact should be concise and engaging.',
});

const learnCountryFactsFlow = ai.defineFlow(
  {
    name: 'learnCountryFactsFlow',
    inputSchema: LearnCountryFactsInputSchema,
    outputSchema: LearnCountryFactsOutputSchema,
  },
  async (input) => {
    const { output } = await learnCountryFactsPrompt(input);
    return output!;
  }
);
