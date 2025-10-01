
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
import { Textarea } from '@/components/ui/textarea';

const payoutHistory = [
  {
    date: '2024-06-01',
    method: 'PayPal',
    amount: 150,
    fee: 4.5,
    finalAmount: 145.5,
    status: 'Completed',
  },
  {
    date: '2024-05-01',
    method: 'Bank Transfer',
    amount: 120,
    fee: 5,
    finalAmount: 115,
    status: 'Completed',
  },
];

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" } = {
    Completed: "default",
    Pending: "secondary",
    Rejected: "destructive",
};

const availableBalance = 341.90;
const minWithdrawal = 20;

export default function RequestPayoutPage() {
  const [amount, setAmount] = useState(minWithdrawal);
  const [error, setError] = useState('');
  
  const withdrawalFeePercent = 2.5; // Example fee
  const fee = (amount * withdrawalFeePercent) / 100;
  const finalAmount = amount - fee;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newAmount = parseFloat(e.target.value) || 0;
    setAmount(newAmount);
    if (newAmount < minWithdrawal) {
      setError(`Minimum withdrawal is $${minWithdrawal}.`);
    } else if (newAmount > availableBalance) {
      setError('Amount exceeds available balance.');
    } else {
      setError('');
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/affiliate">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">Request Payout</h1>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className="text-muted-foreground">Available for Payout</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold font-headline text-primary">${availableBalance.toFixed(2)}</p>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>New Payout Request</CardTitle>
              <CardDescription>
                Withdraw your affiliate earnings. Minimum withdrawal is ${minWithdrawal}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="withdrawal-method">Withdrawal Method</Label>
                <Select defaultValue="paypal">
                  <SelectTrigger id="withdrawal-method">
                    <SelectValue placeholder="Select a method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="crypto">Crypto (USDT)</SelectItem>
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
                  onChange={handleAmountChange}
                  min={minWithdrawal}
                  max={availableBalance}
                  className={error ? 'border-destructive' : ''}
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
              </div>
               <div className="space-y-2">
                <Label htmlFor="account-details">Account Details</Label>
                <Textarea
                    id="account-details"
                    placeholder="e.g., your-paypal-email@example.com or Bank Account Details"
                />
                <p className="text-xs text-muted-foreground">Please double-check your details before submitting.</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2 border">
                <div className="flex justify-between">
                  <span>Requested:</span>
                  <span className="font-medium">${amount.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between">
                  <span>Withdrawal Fee ({withdrawalFeePercent}%):</span>
                  <span className="font-medium text-destructive">-${fee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-primary">
                  <span>You will receive:</span>
                  <span>${finalAmount.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" disabled={!!error || amount <= 0}>
                Confirm Payout Request
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payout History</CardTitle>
          <CardDescription>A record of your past affiliate payouts.</CardDescription>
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
              {payoutHistory.map((item, index) => (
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
