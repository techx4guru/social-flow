
"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

const socialPlatforms = [
  { id: "twitter", label: "X / Twitter" },
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "tiktok", label: "TikTok" },
];

export default function SchedulePostPage() {
  const [date, setDate] = useState<Date>();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/schedule">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Schedule</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">Schedule a Post</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Post Scheduling</CardTitle>
          <CardDescription>
            Choose a draft and set a time for it to be published.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="draft-post">Select Draft Post</Label>
            <Select>
              <SelectTrigger id="draft-post">
                <SelectValue placeholder="Choose a post to schedule" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="post1">
                  Weekly Q&A Session
                </SelectItem>
                <SelectItem value="post2">
                  New Feature Announcement
                </SelectItem>
                <SelectItem value="post3">
                  Holiday Sale Coming Soon
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Date & Time</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="recurrence">Recurrence</Label>
              <Select>
                <SelectTrigger id="recurrence">
                  <SelectValue placeholder="No recurrence" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Social Platforms</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 rounded-lg border p-4">
              {socialPlatforms.map((platform) => (
                <div
                  key={platform.id}
                  className="flex items-center space-x-2"
                >
                  <Checkbox id={platform.id} />
                  <Label
                    htmlFor={platform.id}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {platform.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href="/schedule">Cancel</Link>
          </Button>
          <Button>Schedule Post</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
