"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  AtSign,
  ShieldCheck,
  Edit,
  KeyRound,
  Phone,
  BookUser,
  CreditCard,
  LogOut,
  Mail,
  MoreVertical,
  CheckCircle,
  PlusCircle,
  Users,
} from "lucide-react";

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
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const profileFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  username: z.string().min(3, "Username must be at least 3 characters."),
  email: z.string().email("Please enter a valid email."),
  phoneNumber: z.string().optional(),
  bio: z.string().max(160, "Bio must not be longer than 160 characters.").optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const socialIntegrations = [
    { name: "Google", icon: AtSign, connected: true },
    { name: "Facebook", icon: Users, connected: false },
    { name: "Twitter / X", icon: User, connected: true },
]

export default function ProfilePage() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      fullName: "Demo User",
      username: "demouser",
      email: "user@socialflow.app",
      bio: "Social media enthusiast and content creator.",
    },
  });

  function onSubmit(data: ProfileFormValues) {
    console.log(data);
    // In a real app, you'd handle the form submission here.
  }
  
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
        <h1 className="text-3xl font-bold font-headline">Profile</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column */}
        <div className="lg:col-span-1 flex flex-col gap-8">
           <motion.div variants={cardVariants} initial="hidden" animate="visible">
            <Card>
                <CardHeader className="flex flex-col items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwZXJzb258ZW58MHx8fHwxNzU5MjcxMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="User avatar" />
                        <AvatarFallback>DU</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl font-headline">Demo User</CardTitle>
                    <CardDescription>@demouser</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-4">
                    <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4"/>
                        <span>user@socialflow.app</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ShieldCheck className="w-4 h-4"/>
                        <span className="capitalize">user</span>
                    </div>
                    <Button className="w-full mt-2">
                        <Edit className="mr-2 h-4 w-4"/>
                        Edit Profile
                    </Button>
                </CardContent>
            </Card>
           </motion.div>
           <motion.div variants={cardVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.2s' }}>
            <Card>
                <CardHeader>
                    <CardTitle>Connected Accounts</CardTitle>
                    <CardDescription>Manage your third-party logins.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {socialIntegrations.map(social => (
                         <div key={social.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <social.icon className="w-5 h-5 text-muted-foreground" />
                                <span className="font-medium">{social.name}</span>
                            </div>
                            <Switch checked={social.connected} />
                        </div>
                    ))}
                </CardContent>
            </Card>
           </motion.div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
           <motion.div variants={cardVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.4s' }}>
            <Card>
                <CardHeader>
                <CardTitle>Edit Profile Information</CardTitle>
                <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="fullName"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                    <Input placeholder="Your full name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="username"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                    <Input placeholder="Your username" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                <Input type="email" placeholder="your.email@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Bio</FormLabel>
                                <FormControl>
                                <Textarea placeholder="Tell us a little about yourself" className="resize-none" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" type="button" onClick={() => form.reset()}>Cancel</Button>
                            <Button type="submit">Save Changes</Button>
                        </div>
                    </form>
                </Form>
                </CardContent>
            </Card>
           </motion.div>
           <motion.div variants={cardVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.6s' }}>
            <Card>
                <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Manage your account security.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                        <p className="font-semibold">Two-Factor Authentication (2FA)</p>
                        <p className="text-sm text-muted-foreground">
                            Add an extra layer of security to your account.
                        </p>
                        </div>
                        <Switch id="2fa-switch" />
                    </div>
                     <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="new-password">New Password</Label>
                            <Input id="new-password" type="password" placeholder="••••••••" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirm-password">Confirm Password</Label>
                            <Input id="confirm-password" type="password" placeholder="••••••••" />
                        </div>
                    </div>
                    <Button>
                        <KeyRound className="mr-2 h-4 w-4" /> Change Password
                    </Button>
                </CardContent>
            </Card>
           </motion.div>
        </div>
      </div>
    </div>
  );
}
