
"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const scheduledPostsData = [
  {
    id: "POST001",
    title: "Exciting News! New Collection Drop",
    platforms: ["Instagram", "Facebook"],
    scheduledTime: "2024-07-25 10:00 AM",
    status: "Scheduled",
  },
  {
    id: "POST002",
    title: "Behind the Scenes: Our Creative Process",
    platforms: ["TikTok"],
    scheduledTime: "2024-07-26 03:30 PM",
    status: "Scheduled",
  },
    {
    id: "POST003",
    title: "Weekly Q&A Session",
    platforms: ["X / Twitter"],
    scheduledTime: "2024-07-28 08:00 PM",
    status: "Draft",
  },
];

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  Scheduled: "secondary",
  Published: "default",
  Draft: "outline",
  Failed: "destructive",
};

export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [posts] = useState(scheduledPostsData);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Content Scheduler</h1>
        <Button asChild>
            <Link href="/schedule/new-post">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Post
            </Link>
        </Button>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="p-0 [&_td]:w-14 [&_th]:w-14"
                classNames={{
                  root: "w-full",
                  months: "w-full",
                  month: "w-full",
                  table: "w-full border-collapse",
                  head_row: "flex justify-around",
                  row: "flex w-full mt-2 justify-around",
                }}
              />
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Upcoming Posts</CardTitle>
              <CardDescription>
                Posts scheduled for the selected date.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {posts.length > 0 ? (
                <div className="space-y-4">
                  {posts.filter(p => p.status !== "Draft").slice(0, 2).map(post => (
                    <div key={post.id} className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{post.title}</p>
                        <p className="text-sm text-muted-foreground">{post.scheduledTime}</p>
                      </div>
                       <Badge variant={statusVariant[post.status]}>{post.status}</Badge>
                    </div>
                  ))}
                   {posts.length > 2 && <p className="text-sm text-muted-foreground">and {posts.length - 2} more...</p>}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                  <p className="text-muted-foreground">
                    No posts scheduled for today.
                  </p>
                  <Button variant="link" className="text-primary" asChild>
                    <Link href="/schedule/schedule-post">Schedule a post</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
       <Card>
        <CardHeader>
            <CardTitle className="font-headline">All Posts</CardTitle>
            <CardDescription>
                Manage all your draft, scheduled, and published posts.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Platforms</TableHead>
                        <TableHead>Scheduled Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {posts.map(post => (
                        <TableRow key={post.id}>
                            <TableCell className="font-medium">{post.title}</TableCell>
                            <TableCell>{post.platforms.join(", ")}</TableCell>
                            <TableCell>{post.scheduledTime}</TableCell>
                            <TableCell>
                                <Badge variant={statusVariant[post.status]}>{post.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4"/>
                                            <span className="sr-only">More actions</span>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    </div>
  );
}
