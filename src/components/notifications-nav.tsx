
'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Bell, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from './ui/badge';
import Link from 'next/link';

// Mock data for notifications
const notifications = [
    {
        title: 'Absence Alert: Alex Johnson',
        description: 'Your child was marked absent today.',
        read: false,
    },
    {
        title: 'Parent-Teacher Meeting',
        description: 'Scheduled for this Friday at 3:00 PM.',
        read: false,
    },
    {
        title: 'Holiday Announcement',
        description: 'The institute will be closed for the winter break.',
        read: true,
    },
    {
        title: 'Leave Request Approved',
        description: 'Your leave request for your child has been approved.',
        read: true,
    }
]

export function NotificationsNav() {
  const router = useRouter();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
             <Badge className="absolute top-0 right-0 h-4 w-4 justify-center p-0 text-xs" variant="destructive">{unreadCount}</Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium leading-none">Notifications</p>
            <Button variant="link" size="sm" className="p-0 h-auto">Mark all as read</Button>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
            {notifications.map((notification, index) => (
                <DropdownMenuItem key={index} className="flex items-start gap-2">
                    {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />}
                    <div className={notification.read ? 'pl-4' : ''}>
                        <p className="font-semibold">{notification.title}</p>
                        <p className="text-xs text-muted-foreground">{notification.description}</p>
                    </div>
                </DropdownMenuItem>
            ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
         <DropdownMenuItem onSelect={() => router.push('/notifications')}>
            <Link href="/notifications" className="w-full text-center">
                View All Notifications
            </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
