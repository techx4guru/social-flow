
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
import { Copy, DollarSign, Users, Gift } from "lucide-react";

export default function AffiliatePage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Affiliate Program</h1>
                <Button asChild>
                    <Link href="/affiliate/request-payout">Request Payout</Link>
                </Button>
            </div>
            
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Referral Link</CardTitle>
                    <CardDescription>Share this link to earn commissions on new sign-ups.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="flex w-full max-w-md items-center space-x-2">
                        <Input type="text" readOnly defaultValue="https://socialflow.app/ref/your-code" />
                        <Button type="submit" size="icon">
                            <Copy className="h-4 w-4" />
                            <span className="sr-only">Copy</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>


            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Referrals</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">128</div>
                        <p className="text-xs text-muted-foreground">+15 this month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$1,482.23</div>
                        <p className="text-xs text-muted-foreground">$210.50 this month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Available for Payout</CardTitle>
                        <Gift className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$341.90</div>
                        <p className="text-xs text-muted-foreground">Next payout on July 1st</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
