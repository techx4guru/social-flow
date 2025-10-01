'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';


export default function LoginPage() {
  const [isDemoAdmin, setIsDemoAdmin] = useState(false);
  const { setRole } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    const role = isDemoAdmin ? 'admin' : 'user';
    setRole(role);
    router.push('/dashboard');
  };

  return (
    <Card className="mx-auto max-w-sm w-full">
      <CardHeader className="space-y-2 text-center">
        <Icons.logo className="w-12 h-12 mx-auto text-primary" />
        <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="flex items-center justify-center space-x-2">
            <Label htmlFor="user-demo">User</Label>
            <Switch 
              id="demo-switch" 
              checked={isDemoAdmin}
              onCheckedChange={setIsDemoAdmin}
            />
            <Label htmlFor="admin-demo">Admin</Label>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              defaultValue={isDemoAdmin ? "admin@socialflow.app" : "user@socialflow.app"}
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link
                href="#"
                className="ml-auto inline-block text-sm underline"
              >
                Forgot your password?
              </Link>
            </div>
            <Input id="password" type="password" required defaultValue="demopassword" />
          </div>
          <Button onClick={handleLogin} type="submit" className="w-full bg-primary hover:bg-primary/90">
            Login
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline">
              Google
            </Button>
             <Button variant="outline">
              Apple
            </Button>
          </div>
        </div>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="underline text-primary">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
