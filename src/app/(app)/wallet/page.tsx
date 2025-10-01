import Link from "next/link";
import { Button } from "@/components/ui/button";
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
import { Download, Upload } from "lucide-react";

const transactions = [
    { id: "TRN001", type: "Deposit", date: "2023-06-20", status: "Completed", amount: "$100.00" },
    { id: "TRN002", type: "Order", date: "2023-06-23", status: "Completed", amount: "-$25.00" },
    { id: "TRN003", type: "Order", date: "2023-06-24", status: "Completed", amount: "-$15.00" },
    { id: "TRN004", type: "Withdrawal", date: "2023-06-25", status: "Pending", amount: "-$50.00" },
    { id: "TRN005", type: "Refund", date: "2023-06-26", status: "Completed", amount: "+$10.00" },
];

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" } = {
  Completed: "default",
  Pending: "secondary",
};


export default function WalletPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Wallet</h1>
                <div className="flex gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/wallet/deposit">
                            <Download className="mr-2 h-4 w-4" />
                            Deposit
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/wallet/withdraw">
                            <Upload className="mr-2 h-4 w-4" />
                            Withdraw
                        </Link>
                    </Button>
                </div>
            </div>

            <Card className="max-w-md">
                <CardHeader>
                    <CardTitle className="text-muted-foreground">Current Balance</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-5xl font-bold font-headline text-primary">$150.75</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>
                    Your recent deposits, withdrawals, and order payments.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {transactions.map((t) => (
                        <TableRow key={t.id}>
                        <TableCell className="font-medium">{t.id}</TableCell>
                        <TableCell>{t.type}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariant[t.status] || "outline"}>
                            {t.status}
                            </Badge>
                        </TableCell>
                        <TableCell>{t.date}</TableCell>
                        <TableCell className={`text-right font-medium ${t.amount.startsWith('-') ? 'text-destructive' : 'text-green-600'}`}>{t.amount}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
    );
}