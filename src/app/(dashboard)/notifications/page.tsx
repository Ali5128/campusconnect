'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// Mock data - in a real app, this would come from an API
const notifications = [
    {
        title: 'Parent-Teacher Meeting',
        description: 'A parent-teacher meeting is scheduled for this Friday at 3:00 PM in the main hall. Please confirm your attendance.',
        date: '2 days ago',
        read: false,
    },
    {
        title: 'Holiday Announcement: Winter Break',
        description: 'The institute will be closed from December 22nd to January 5th for the winter break. Classes will resume on January 8th.',
        date: '5 days ago',
        read: false,
    },
    {
        title: 'Report Cards Published',
        description: 'Your child\'s term 1 report card has been published. You can view it in the "Results" section of the dashboard.',
        date: '1 week ago',
        read: true,
    },
    {
        title: 'Annual Sports Day',
        description: 'The annual sports day will be held on December 15th. All parents are invited to attend and cheer for the students.',
        date: '2 weeks ago',
        read: true,
    }
]

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Bell className="h-8 w-8" /> Notifications
            </h1>
            <p className="text-muted-foreground">
            View all your important announcements and updates here.
            </p>
        </div>
        <Button><Check className="mr-2 h-4 w-4"/> Mark All as Read</Button>
      </header>

      <Card>
        <CardContent className="p-0">
          <ul className="divide-y">
            {notifications.map((notification, index) => (
               <li key={index} className={cn("flex items-start gap-4 p-4", !notification.read && 'bg-primary/5')}>
                <div className={cn("h-2.5 w-2.5 shrink-0 rounded-full mt-1.5", !notification.read ? 'bg-primary' : 'bg-muted-foreground/50')} />
                <div className="flex-grow">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold">{notification.title}</p>
                        <span className="text-xs text-muted-foreground">{notification.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                </div>
               </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
