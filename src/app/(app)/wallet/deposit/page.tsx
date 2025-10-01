
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';

const depositHistory = [
  {
    date: '2024-07-01',
    method: 'Card',
    amount: 100,
    fee: 2,
    finalAmount: 98,
    status: 'Completed',
  },
  {
    date: '2024-06-15',
    method: 'PayPal',
    amount: 50,
    fee: 1.5,
    finalAmount: 48.5,
    status: 'Completed',
  },
];

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" } = {
    Completed: "default",
    Pending: "secondary",
    Failed: "destructive"
};

export default function DepositPage() {
  const [amount, setAmount] = useState(5);
  const depositFeePercent = 2; // Example fee
  const fee = (amount * depositFeePercent) / 100;
  const finalAmount = amount - fee;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/wallet">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">Deposit Funds</h1>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className="text-muted-foreground">Current Balance</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold font-headline text-primary">$150.75</p>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>New Deposit</CardTitle>
              <CardDescription>
                Add funds to your wallet. Minimum deposit is $5.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="deposit-method">Deposit Method</Label>
                <Select defaultValue="card">
                  <SelectTrigger id="deposit-method">
                    <SelectValue placeholder="Select a method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="crypto">Crypto</SelectItem>
                    <SelectItem value="mobile-money">Mobile Money</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (USD)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(5, parseFloat(e.target.value) || 0))}
                  min="5"
                />
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2 border">
                <div className="flex justify-between">
                  <span>Deposit Fee ({depositFeePercent}%):</span>
                  <span className="font-medium">${fee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-primary">
                  <span>You will receive:</span>
                  <span>${finalAmount.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Confirm Deposit</Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Deposit History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Final Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {depositHistory.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.method}</TableCell>
                  <TableCell>${item.amount.toFixed(2)}</TableCell>
                  <TableCell>${item.fee.toFixed(2)}</TableCell>
                  <TableCell>${item.finalAmount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[item.status as keyof typeof statusVariant] || "outline"}>
                        {item.status}
                    </Badge>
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
