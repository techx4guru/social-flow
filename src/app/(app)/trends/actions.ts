'use server';

import {determineTrendUsefulness} from '@/ai/flows/determine-trend-usefulness';
import {generateContentIdeasFromTrend} from '@/ai/flows/generate-content-ideas-from-trend';
import {z} from 'zod';

const trendSchema = z.object({
  trendingTopic: z.string().min(3, 'Topic must be at least 3 characters long.'),
  userNiche: z.string().min(3, 'Niche must be at least 3 characters long.'),
});

export type TrendAnalysisState = {
  usefulness?: {
    isUseful: boolean;
    reason: string;
  };
  ideas?: string[];
  error?: string | {[key: string]: any};
  message?: string;
};

export async function analyzeTrend(
  prevState: TrendAnalysisState,
  formData: FormData
): Promise<TrendAnalysisState> {
  const validatedFields = trendSchema.safeParse({
    trendingTopic: formData.get('trendingTopic'),
    userNiche: formData.get('userNiche'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const {trendingTopic, userNiche} = validatedFields.data;

  try {
    const [usefulnessResult, ideasResult] = await Promise.all([
      determineTrendUsefulness({trendingTopic, userNiche}),
      generateContentIdeasFromTrend({trendingTopic, userProfile: userNiche}),
    ]);

    return {
      usefulness: usefulnessResult,
      ideas: ideasResult.contentIdeas,
    };
  } catch (error) {
    console.error(error);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
