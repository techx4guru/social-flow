'use server';
/**
 * @fileOverview Generates content ideas based on a trending topic.
 *
 * - generateContentIdeasFromTrend - A function that generates content ideas from a trending topic.
 * - GenerateContentIdeasFromTrendInput - The input type for the generateContentIdeasFromTrend function.
 * - GenerateContentIdeasFromTrendOutput - The return type for the generateContentIdeasFromTrend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentIdeasFromTrendInputSchema = z.object({
  trendingTopic: z.string().describe('The trending topic to generate content ideas for.'),
  userProfile: z.string().describe('The user profile or niche for whom the content is being generated.'),
});
export type GenerateContentIdeasFromTrendInput = z.infer<typeof GenerateContentIdeasFromTrendInputSchema>;

const GenerateContentIdeasFromTrendOutputSchema = z.object({
  contentIdeas: z.array(z.string()).describe('An array of content ideas based on the trending topic and user profile.'),
});
export type GenerateContentIdeasFromTrendOutput = z.infer<typeof GenerateContentIdeasFromTrendOutputSchema>;

export async function generateContentIdeasFromTrend(input: GenerateContentIdeasFromTrendInput): Promise<GenerateContentIdeasFromTrendOutput> {
  return generateContentIdeasFromTrendFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContentIdeasFromTrendPrompt',
  input: {schema: GenerateContentIdeasFromTrendInputSchema},
  output: {schema: GenerateContentIdeasFromTrendOutputSchema},
  prompt: `You are a social media expert. Generate 5 content ideas based on the trending topic: {{{trendingTopic}}} for the following user profile: {{{userProfile}}}. Return the content ideas in array format.
`,
});

const generateContentIdeasFromTrendFlow = ai.defineFlow(
  {
    name: 'generateContentIdeasFromTrendFlow',
    inputSchema: GenerateContentIdeasFromTrendInputSchema,
    outputSchema: GenerateContentIdeasFromTrendOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
