import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { ArrowLeft } from "lucide-react";

export default function NewOrderPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/orders">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Orders</span>
            </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">New Order</h1>
      </div>
      <Card className="max-w-2xl mx-auto w-full">
        <CardHeader>
          <CardTitle>Place a New Order</CardTitle>
          <CardDescription>
            Select a service and fill in the details below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="service-category">Category</Label>
              <Select>
                <SelectTrigger id="service-category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="youtube">YouTube</SelectItem>
                  <SelectItem value="twitter">X / Twitter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-type">Service</Label>
              <Select>
                <SelectTrigger id="service-type">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="followers">Followers (Organic)</SelectItem>
                  <SelectItem value="likes">Likes (Instant)</SelectItem>
                  <SelectItem value="views">Views (Drip-feed)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="link">Link</Label>
              <Input
                id="link"
                placeholder="https://instagram.com/yourprofile"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" type="number" placeholder="1000" required />
              <p className="text-sm text-muted-foreground">Min: 100, Max: 10000</p>
            </div>
             <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea id="notes" placeholder="Any special instructions for your order." />
            </div>
            <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2">
                <div className="flex justify-between">
                    <span>Charge:</span>
                    <span className="font-medium">$25.00</span>
                </div>
                 <div className="flex justify-between text-primary">
                    <span>Your Balance:</span>
                    <span className="font-medium">$150.75</span>
                </div>
            </div>
            <Button type="submit" className="w-full">
              Place Order
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
