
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
import { MoreHorizontal, FileDown } from "lucide-react";
import {
  AlertCircle,
  CheckCircle,
  ShieldQuestion
} from "lucide-react";

const flaggedActivities = [
  {
    id: "FLAG_001",
    userId: "USR_1024",
    type: "Rapid Orders",
    details: "5 orders in 2 minutes",
    status: "Pending",
    date: "2024-07-28 10:30 AM",
  },
  {
    id: "FLAG_002",
    userId: "USR_1035",
    type: "Abnormal Deposit",
    details: "$5000 deposit from new account",
    status: "Pending",
    date: "2024-07-28 09:15 AM",
  },
  {
    id: "FLAG_003",
    userId: "USR_1007",
    type: "Duplicate Account",
    details: "Same IP as USR_1008",
    status: "Reviewed",
    date: "2024-07-27 05:00 PM",
  },
  {
    id: "FLAG_004",
    userId: "USR_1041",
    type: "Rapid Orders",
    details: "10 orders in 5 minutes",
    status: "Pending",
    date: "2024-07-27 04:12 PM",
  },
    {
    id: "FLAG_005",
    userId: "USR_1012",
    type: "Abnormal Withdrawal",
    details: "$2000 withdrawal request after $2100 deposit",
    status: "Approved (Safe)",
    date: "2024-07-26 11:00 AM",
  },
];

const statusConfig: { [key: string]: { variant: "default" | "secondary" | "destructive" | "outline", icon: React.ElementType } } = {
  Pending: { variant: "secondary", icon: AlertCircle },
  Reviewed: { variant: "outline", icon: ShieldQuestion },
  "Approved (Safe)": { variant: "default", icon: CheckCircle },
  Rejected: { variant: "destructive", icon: AlertCircle },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FraudDetectionPage() {
  return (
    <motion.div
      className="flex flex-col gap-8"
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Fraud Detection</h1>
        <Button>
            <FileDown className="mr-2 h-4 w-4" />
            Export Report
        </Button>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">New flagged activities</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cases Resolved (24h)</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">8 safe, 4 rejected</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fraud Rate</CardTitle>
            <ShieldQuestion className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.8%</div>
            <p className="text-xs text-muted-foreground">Of all transactions</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Flagged Activities</CardTitle>
          <CardDescription>
            Suspicious activities requiring review from an administrator.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Flag ID</TableHead>
                <TableHead>User ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flaggedActivities.map((activity) => {
                  const config = statusConfig[activity.status as keyof typeof statusConfig] || { variant: "outline", icon: ShieldQuestion };
                  return (
                    <TableRow key={activity.id}>
                        <TableCell className="font-medium">{activity.id}</TableCell>
                        <TableCell>{activity.userId}</TableCell>
                        <TableCell>{activity.type}</TableCell>
                        <TableCell>{activity.details}</TableCell>
                        <TableCell>{activity.date}</TableCell>
                        <TableCell>
                            <Badge variant={config.variant} className="gap-1">
                                <config.icon className="h-3 w-3" />
                                {activity.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Approve (Mark as Safe)</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                                Reject & Investigate
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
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
