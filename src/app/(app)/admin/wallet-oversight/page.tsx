
'use client';

import { motion } from "framer-motion";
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
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, FileDown, ArrowDown, ArrowUp } from "lucide-react";

const transactions = [
  {
    id: "TRN_001",
    userId: "USR_1024",
    type: "Deposit",
    amount: 100.0,
    status: "Completed",
    date: "2024-07-28",
  },
  {
    id: "TRN_002",
    userId: "USR_1025",
    type: "Withdrawal",
    amount: 50.0,
    status: "Pending",
    date: "2024-07-28",
  },
  {
    id: "TRN_003",
    userId: "USR_1024",
    type: "Order",
    amount: -15.5,
    status: "Completed",
    date: "2024-07-27",
  },
  {
    id: "TRN_004",
    userId: "USR_1026",
    type: "Deposit",
    amount: 200.0,
    status: "Completed",
    date: "2024-07-26",
  },
    {
    id: "TRN_005",
    userId: "USR_1025",
    type: "Withdrawal",
    amount: 75.0,
    status: "Rejected",
    date: "2024-07-25",
  },
];

const typeConfig: { [key: string]: { icon: React.ElementType, color: string } } = {
    Deposit: { icon: ArrowDown, color: "text-green-500" },
    Withdrawal: { icon: ArrowUp, color: "text-destructive" },
    Order: { icon: ArrowUp, color: "text-destructive" },
    Refund: { icon: ArrowDown, color: "text-green-500" },
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    Completed: "default",
    Pending: "secondary",
    Rejected: "destructive",
    Processing: "outline",
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WalletOversightPage() {
  return (
    <motion.div
      className="flex flex-col gap-8"
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Wallet Oversight</h1>
        <Button>
          <FileDown className="mr-2 h-4 w-4" />
          Export Transactions
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Platform Transactions</CardTitle>
          <CardDescription>
            Monitor and manage all deposits, withdrawals, and order payments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>User ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => {
                  const config = typeConfig[transaction.type as keyof typeof typeConfig] || { icon: ArrowUp, color: "text-muted-foreground" };
                  return (
                    <TableRow key={transaction.id}>
                        <TableCell className="font-medium">{transaction.id}</TableCell>
                        <TableCell>{transaction.userId}</TableCell>
                        <TableCell>
                            <div className={`flex items-center gap-2 ${config.color}`}>
                                <config.icon className="h-4 w-4"/>
                                <span>{transaction.type}</span>
                            </div>
                        </TableCell>
                        <TableCell>{transaction.date}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariant[transaction.status]}>{transaction.status}</Badge>
                        </TableCell>
                        <TableCell className={`text-right font-semibold ${config.color}`}>
                            {transaction.amount < 0 ? `-$${Math.abs(transaction.amount).toFixed(2)}` : `$${transaction.amount.toFixed(2)}`}
                        </TableCell>
                        <TableCell className="text-right">
                        {transaction.status === 'Pending' && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Review Request</DropdownMenuLabel>
                                <DropdownMenuItem>Approve</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                    Reject
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>View User</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                        </TableCell>
                    </TableRow>
                )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  );
}
