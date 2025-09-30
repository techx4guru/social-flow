'use server';

/**
 * @fileOverview Determines the usefulness of a trending topic for a given niche.
 *
 * - determineTrendUsefulness - A function that determines the usefulness of a trending topic.
 * - DetermineTrendUsefulnessInput - The input type for the determineTrendUsefulness function.
 * - DetermineTrendUsefulnessOutput - The return type for the determineTrendUsefulness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineTrendUsefulnessInputSchema = z.object({
  trendingTopic: z.string().describe('The trending topic to evaluate.'),
  userNiche: z.string().describe('The user\u0027s specific niche or area of interest.'),
});

export type DetermineTrendUsefulnessInput = z.infer<
  typeof DetermineTrendUsefulnessInputSchema
>;

const DetermineTrendUsefulnessOutputSchema = z.object({
  isUseful: z
    .boolean()
    .describe(
      'Whether the trending topic is likely to be useful for the user\u0027s niche.'
    ),
  reason: z
    .string()
    .describe(
      'The reasoning behind the determination of usefulness, explaining why it is or is not a good fit.'
    ),
});

export type DetermineTrendUsefulnessOutput = z.infer<
  typeof DetermineTrendUsefulnessOutputSchema
>;

export async function determineTrendUsefulness(
  input: DetermineTrendUsefulnessInput
): Promise<DetermineTrendUsefulnessOutput> {
  return determineTrendUsefulnessFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineTrendUsefulnessPrompt',
  input: {schema: DetermineTrendUsefulnessInputSchema},
  output: {schema: DetermineTrendUsefulnessOutputSchema},
  prompt: `You are an expert in social media trend analysis and niche relevance.

  Given a trending topic and a user's niche, determine if the trending topic would be useful for the user to create content around.

  Trending Topic: {{{trendingTopic}}}
  User Niche: {{{userNiche}}}

  Consider factors such as audience overlap, potential for engagement, and overall relevance.
  Explain your reasoning in detail.`,
});

const determineTrendUsefulnessFlow = ai.defineFlow(
  {
    name: 'determineTrendUsefulnessFlow',
    inputSchema: DetermineTrendUsefulnessInputSchema,
    outputSchema: DetermineTrendUsefulnessOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
