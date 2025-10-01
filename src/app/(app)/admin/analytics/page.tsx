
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
  DollarSign,
  Users,
  ShoppingCart,
  Activity,
  FileDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const dailyData = [
  { date: "2024-07-01", users: 5, orders: 12 },
  { date: "2024-07-02", users: 7, orders: 15 },
  { date: "2024-07-03", users: 6, orders: 14 },
  { date: "2024-07-04", users: 8, orders: 18 },
  { date: "2024-07-05", users: 10, orders: 22 },
  { date: "2024-07-06", users: 9, orders: 20 },
  { date: "2024-07-07", users: 12, orders: 25 },
];

const revenueData = [
  { name: "Instagram", revenue: 4000 },
  { name: "YouTube", revenue: 3000 },
  { name: "TikTok", revenue: 2000 },
  { name: "Twitter", revenue: 2780 },
  { name: "Facebook", revenue: 1890 },
];

const distributionData = [
  { name: "Instagram Followers", value: 400 },
  { name: "YouTube Views", value: 300 },
  { name "TikTok Likes", value: 300 },
  { name: "Other", value: 200 },
];

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];


const chartConfig = {
  users: { label: "New Users", color: "hsl(var(--chart-1))" },
  orders: { label: "New Orders", color: "hsl(var(--chart-2))" },
  revenue: { label: "Revenue", color: "hsl(var(--chart-1))" },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
        },
    }),
};

export default function AdminAnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Global Analytics</h1>
         <Button>
          <FileDown className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">10,240</div>
              <p className="text-xs text-muted-foreground">+150 in the last 30 days</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,250</div>
              <p className="text-xs text-muted-foreground">+85 in the last 30 days</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$145,231.89</div>
              <p className="text-xs text-muted-foreground">+$12,100 in the last 30 days</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12.5%</div>
              <p className="text-xs text-muted-foreground">Average across all platforms</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants}>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Daily New Users & Orders</CardTitle>
                    <CardDescription>Trends for the last 7 days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
                        <LineChart data={dailyData}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Line dataKey="users" type="monotone" stroke="var(--color-users)" strokeWidth={2} dot={true} />
                            <Line dataKey="orders" type="monotone" stroke="var(--color-orders)" strokeWidth={2} dot={true} />
                        </LineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </motion.div>
         <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants}>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Revenue by Platform</CardTitle>
                    <CardDescription>Top-performing social media platforms.</CardDescription>
                </CardHeader>
                <CardContent>
                     <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
                        <BarChart data={revenueData}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </motion.div>
         <motion.div custom={6} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle className="font-headline">Order Distribution by Service</CardTitle>
                    <CardDescription>Most popular services ordered by users.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={{}} className="min-h-[300px] w-full">
                        <PieChart>
                            <Pie
                                data={distributionData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={120}
                                dataKey="value"
                            >
                                {distributionData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <ChartLegend content={<ChartLegendContent />} />
                        </PieChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </motion.div>
      </div>
    </div>
  );
}
