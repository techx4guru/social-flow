"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CreditCard,
  Download,
  PlusCircle,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";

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
import { Separator } from "@/components/ui/separator";

const paymentMethods = [
  { type: "Visa", last4: "4242", expires: "08/26" },
  { type: "Mastercard", last4: "1234", expires: "11/24" },
];

const billingHistory = [
  {
    date: "2024-07-01",
    description: "Pro Plan Subscription",
    amount: "$49.00",
    status: "Paid",
  },
  {
    date: "2024-06-25",
    description: "Order #ORD005",
    amount: "$15.00",
    status: "Paid",
  },
  {
    date: "2024-06-20",
    description: "Wallet Deposit",
    amount: "$100.00",
    status: "Paid",
  },
  {
    date: "2024-06-01",
    description: "Pro Plan Subscription",
    amount: "$49.00",
    status: "Paid",
  },
  {
    date: "2024-05-15",
    description: "Order #ORD004",
    amount: "$25.00",
    status: "Paid",
  },
];

const statusIcons = {
    Paid: <CheckCircle className="h-4 w-4 text-green-500" />,
    Pending: <Clock className="h-4 w-4 text-yellow-500" />,
    Failed: <AlertCircle className="h-4 w-4 text-red-500" />,
}

export default function BillingPage() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Dashboard</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">Billing</h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <motion.div variants={cardVariants} initial="hidden" animate="visible">
            <Card>
              <CardHeader>
                <CardTitle>Current Plan</CardTitle>
                <CardDescription>Your active subscription details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                    <p className="text-2xl font-semibold font-headline text-primary">Pro Plan</p>
                    <p className="text-sm text-muted-foreground">Renews on August 1, 2024</p>
                </div>
                <Badge>Active</Badge>
                <Button className="w-full">Upgrade Plan</Button>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.2s' }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="grid gap-1.5">
                    <CardTitle>Payment Methods</CardTitle>
                    <CardDescription>Your saved cards.</CardDescription>
                </div>
                 <Button size="sm">
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {paymentMethods.map((method, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CreditCard className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{method.type} ending in {method.last4}</p>
                          <p className="text-sm text-muted-foreground">
                            Expires {method.expires}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Make default</span>
                      </Button>
                    </div>
                    {index < paymentMethods.length -1 && <Separator className="mt-4"/>}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <motion.div variants={cardVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.4s' }}>
            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
                <CardDescription>
                  Your recent transactions and subscription payments.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Invoice</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {billingHistory.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.date}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                {statusIcons[item.status as keyof typeof statusIcons]}
                                <span>{item.status}</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-right">{item.amount}</TableCell>
                        <TableCell className="text-right">
                           <Button variant="outline" size="icon">
                                <Download className="h-4 w-4" />
                                <span className="sr-only">Download invoice</span>
                           </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
