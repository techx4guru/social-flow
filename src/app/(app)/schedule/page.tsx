import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export default function SchedulePage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Content Scheduler</h1>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Post
                </Button>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardContent className="p-0">
                           <Calendar
                                mode="single"
                                selected={new Date()}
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
                            <CardDescription>Your scheduled posts for today.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                                <p className="text-muted-foreground">No posts scheduled for today.</p>
                                <Button variant="link" className="text-primary">Schedule a post</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
