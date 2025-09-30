import { TrendAnalyzer } from "./trend-analyzer";

export default function TrendsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">AI Trend Discovery</h1>
      </div>
      <TrendAnalyzer />
    </div>
  );
}