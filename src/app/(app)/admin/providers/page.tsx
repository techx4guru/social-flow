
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
import { MoreHorizontal, PlusCircle, CheckCircle, AlertTriangle, Power } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const providers = [
  {
    id: "PROV_001",
    name: "SMMKings",
    type: "Bot",
    platform: "Instagram",
    status: "Active",
    apiKey: "sk_live_...a1b2",
    health: "Healthy",
  },
  {
    id: "PROV_002",
    name: "OrganicBoost",
    type: "Organic",
    platform: "YouTube",
    status: "Active",
    apiKey: "pk_test_...c3d4",
    health: "Healthy",
  },
  {
    id: "PROV_003",
    name: "SocialPanel",
    type: "Bot",
    platform: "TikTok",
    status: "Inactive",
    apiKey: "api_key...e5f6",
    health: "Offline",
  },
  {
    id: "PROV_004",
    name: "Followerz",
    type: "Bot",
    platform: "Twitter",
    status: "Active",
    apiKey: "token_...g7h8",
    health: "Degraded",
  },
];

const healthConfig: { [key: string]: { variant: "default" | "secondary" | "destructive", icon: React.ElementType } } = {
    Healthy: { variant: "default", icon: CheckCircle },
    Degraded: { variant: "secondary", icon: AlertTriangle },
    Offline: { variant: "destructive", icon: Power },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProvidersPage() {
  return (
    <motion.div
      className="flex flex-col gap-8"
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Providers</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Provider
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Service Providers</CardTitle>
          <CardDescription>
            Integrate and manage third-party APIs for service fulfillment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {providers.map((provider) => {
                const config = healthConfig[provider.health as keyof typeof healthConfig] || { variant: "outline", icon: Power };
                return (
                    <TableRow key={provider.id}>
                        <TableCell className="font-medium">{provider.name}</TableCell>
                        <TableCell>
                            <Badge variant={provider.type === "Organic" ? "secondary" : "outline"}>
                                {provider.type}
                            </Badge>
                        </TableCell>
                        <TableCell>{provider.platform}</TableCell>
                        <TableCell>
                            <Badge variant={config.variant} className="gap-1">
                                <config.icon className="h-3 w-3" />
                                {provider.health}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <Switch checked={provider.status === 'Active'} aria-label="Toggle Provider Status"/>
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
                            <DropdownMenuItem>Edit Provider</DropdownMenuItem>
                            <DropdownMenuItem>Test Connection</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                                Remove Provider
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
