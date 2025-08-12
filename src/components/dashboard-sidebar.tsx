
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
  ClipboardList,
  CheckCircle,
  BarChart3,
  Users,
  CheckSquare,
  Send,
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
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/admin/institute', icon: Settings, label: 'Institute Management' },
  { href: '/admin/users', icon: Users, label: 'User Management' },
  { href: '/admin/suggestions', icon: BrainCircuit, label: 'Smart Suggestions' },
  { href: '/notifications', icon: Bell, label: 'Notifications' },
  { href: '/send-notification', icon: Send, label: 'Send Notification' },
];

const teacherNav = [
  { href: '/teacher', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/teacher/attendance', icon: CheckSquare, label: 'Take Attendance' },
  { href: '/teacher/students', icon: Users, label: 'Student Management' },
  { href: '/teacher/reports', icon: FileText, label: 'Reports' },
  { href: '/notifications', icon: Bell, label: 'Notifications' },
  { href: '/send-notification', icon: Send, label: 'Send Notification' },
];

const studentNav = [
    { href: '/student', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/student/attendance', icon: CheckCircle, label: 'Attendance'},
    { href: '/student/results', icon: BarChart3, label: 'Results'},
    { href: '/student/leave-application', icon: FileText, label: 'Leave Application' },
    { href: '/student/application-summary', icon: ClipboardList, label: 'Application Summary' },
    { href: '/notifications', icon: Bell, label: 'Notifications' },
];

const parentNav = [
    { href: '/parent', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/parent/add-child', icon: UserPlus, label: 'Add Child' },
    { href: '/parent/attendance', icon: CheckCircle, label: "Child's Attendance"},
    { href: '/parent/results', icon: BarChart3, label: "Child's Results"},
    { href: '/parent/leave-application', icon: FileText, label: 'Leave Application' },
    { href: '/notifications', icon: Bell, label: 'Notifications' },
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
          {currentNav.map((item) => (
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
