
import Link from "next/link";
import {
  ArrowLeft,
  Image as ImageIcon,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function NewPostPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/schedule">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Schedule</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">New Post</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Create a New Post</CardTitle>
          <CardDescription>
            Craft your content and decide when to share it.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="post-title">Post Title</Label>
            <Input id="post-title" placeholder="e.g., My Awesome New Post" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-content">Post Content</Label>
            <Textarea
              id="post-content"
              placeholder="Start writing your amazing content here..."
              className="min-h-40"
            />
          </div>
          <div className="space-y-2">
            <Label>Media</Label>
            <div className="flex gap-4">
              <Button variant="outline" className="w-full justify-start gap-2">
                <ImageIcon className="h-4 w-4" />
                Upload Image
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Video className="h-4 w-4" />
                Upload Video
              </Button>
            </div>
            <Input type="file" className="hidden" id="media-upload" multiple />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="tags">Tags / Hashtags</Label>
              <Input id="tags" placeholder="e.g., #socialmedia, #marketing" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="announcement">Announcement</SelectItem>
                  <SelectItem value="promotion">Promotion</SelectItem>
                  <SelectItem value="behind-the-scenes">
                    Behind the Scenes
                  </SelectItem>
                  <SelectItem value="tutorial">Tutorial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Visibility</Label>
            <RadioGroup defaultValue="public" className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="public" id="r-public" />
                <Label htmlFor="r-public">Public</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="private" id="r-private" />
                <Label htmlFor="r-private">Private</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            <Button variant="outline">Save Draft</Button>
            <Button variant="secondary">Schedule Later</Button>
            <Button>Publish Now</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
