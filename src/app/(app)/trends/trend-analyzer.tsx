'use client';

import {useActionState} from 'react';
import {useFormStatus} from 'react-dom';
import {analyzeTrend, TrendAnalysisState} from './actions';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Badge} from '@/components/ui/badge';
import {Lightbulb, Loader2, ThumbsDown, ThumbsUp} from 'lucide-react';
import {Textarea} from '@/components/ui/textarea';

const initialState: TrendAnalysisState = {};

function SubmitButton() {
  const {pending} = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        'Analyze Trend'
      )}
    </Button>
  );
}

export function TrendAnalyzer() {
  const [state, formAction] = useActionState(analyzeTrend, initialState);

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline">Analyze a Trend</CardTitle>
          <CardDescription>
            See if a trending topic is a good fit for your niche.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="trendingTopic">Trending Topic</Label>
              <Input
                id="trendingTopic"
                name="trendingTopic"
                placeholder="e.g., 'Cottagecore Aesthetic'"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userNiche">Your Niche / Profile</Label>
              <Textarea
                id="userNiche"
                name="userNiche"
                placeholder="e.g., 'Handmade pottery artist selling on Etsy'"
                required
              />
            </div>
            <SubmitButton />
            {typeof state.error === 'string' && (
              <p className="text-sm text-destructive">{state.error}</p>
            )}
          </form>
        </CardContent>
      </Card>

      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Lightbulb className="text-primary" /> Usefulness Analysis
            </CardTitle>
            <CardDescription>
              AI-powered insights into the trend's relevance for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.usefulness ? (
              <div className="space-y-4">
                {state.usefulness.isUseful ? (
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"
                  >
                    <ThumbsUp className="mr-2 h-4 w-4" />
                    Likely Useful
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    <ThumbsDown className="mr-2 h-4 w-4" />
                    Likely Not Useful
                  </Badge>
                )}
                <p className="text-sm text-muted-foreground">
                  {state.usefulness.reason}
                </p>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                Your analysis will appear here.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              AI-Generated Content Ideas
            </CardTitle>
            <CardDescription>
              Kickstart your creativity with these ideas based on the trend.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.ideas ? (
              <ul className="space-y-3">
                {state.ideas.map((idea, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    <span className="flex-1 text-sm">{idea}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                Your content ideas will appear here.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
