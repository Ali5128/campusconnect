'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Settings,
  FileText,
  BrainCircuit,
  User,
  UserPlus,
  Bell,
} from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { useRole } from '@/hooks/use-role';
import type { Role } from '@/lib/types';

const adminNav = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/institute', icon: Settings, label: 'Institute Management' },
  { href: '/admin/suggestions', icon: BrainCircuit, label: 'Smart Suggestions' },
];

const teacherNav = [
  { href: '/teacher', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/teacher/reports', icon: FileText, label: 'Reports' },
];

const studentNav = [{ href: '/student', icon: LayoutDashboard, label: 'Dashboard' }];

const parentNav = [
    { href: '/parent', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/parent/add-child', icon: UserPlus, label: 'Add Child' },
];

const commonNav = [
    { href: '/notifications', icon: Bell, label: 'Notifications' },
    { href: '/profile', icon: User, label: 'Profile' }
];

const navItems: Record<Role, typeof adminNav> = {
  admin: adminNav,
  teacher: teacherNav,
  student: studentNav,
  parent: parentNav,
};

export function DashboardSidebar() {
  const pathname = usePathname();
  const role = useRole();

  const currentNav = role ? navItems[role] : [];
  const allNav = [...currentNav, ...commonNav];

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-sidebar-primary" />
          <span className="text-lg font-semibold text-sidebar-foreground">
            Classe
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {allNav.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                  asChild
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
