'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Calendar,
  LayoutDashboard,
  Plug,
  Settings,
  ShoppingCart,
  TrendingUp,
  Users,
  Wallet,
  Shield,
  UserCog
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const allNavItems = [
  // User items
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['user', 'admin'] },
  { href: '/schedule', icon: Calendar, label: 'Schedule', roles: ['user'] },
  { href: '/trends', icon: TrendingUp, label: 'Trends', roles: ['user'] },
  { href: '/orders', icon: ShoppingCart, label: 'Orders', roles: ['user', 'admin'] },
  { href: '/wallet', icon: Wallet, label: 'Wallet', roles: ['user'] },
  { href: '/affiliate', icon: Users, label: 'Affiliate', roles: ['user'] },
  { href: '/integrations', icon: Plug, label: 'Integrations', roles: ['user'] },
  // Admin items
  { href: '/admin/analytics', icon: TrendingUp, label: 'Global Analytics', roles: ['admin'] },
  { href: '/admin/users', icon: UserCog, label: 'User Management', roles: ['admin'] },
  { href: '/admin/providers', icon: Plug, label: 'Providers', roles: ['admin'] },
  { href: '/admin/wallet-oversight', icon: Wallet, label: 'Wallet Oversight', roles: ['admin'] },
  { href: '/admin/fraud-detection', icon: Shield, label: 'Fraud Detection', roles: ['admin'] },
  // Common items
  { href: '/settings', icon: Settings, label: 'Settings', roles: ['user', 'admin'] },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { role } = useAuth();

  const navItems = allNavItems.filter(item => item.roles.includes(role));

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href}>
            <SidebarMenuButton
              isActive={pathname.startsWith(item.href)}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
