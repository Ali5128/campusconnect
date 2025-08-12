'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Check, CheckCircle, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useRole } from '@/hooks/use-role';
import { useToast } from '@/hooks/use-toast';

// Mock data - in a real app, this would come from an API
const notifications = [
    {
        id: 1,
        type: 'leave_request',
        title: 'Leave Application: Alex Johnson',
        description: 'Reason: Attending a family wedding out of town.',
        details: 'Dates: 20 Dec - 22 Dec',
        date: '1 hour ago',
        read: false,
    },
    {
        id: 2,
        type: 'announcement',
        title: 'Parent-Teacher Meeting',
        description: 'A parent-teacher meeting is scheduled for this Friday at 3:00 PM in the main hall. Please confirm your attendance.',
        date: '2 days ago',
        read: false,
    },
    {
        id: 3,
        type: 'announcement',
        title: 'Holiday Announcement: Winter Break',
        description: 'The institute will be closed from December 22nd to January 5th for the winter break. Classes will resume on January 8th.',
        date: '5 days ago',
        read: false,
    },
    {
        id: 4,
        type: 'announcement',
        title: 'Report Cards Published',
        description: 'Your child\'s term 1 report card has been published. You can view it in the "Results" section of the dashboard.',
        date: '1 week ago',
        read: true,
    },
    {
        id: 5,
        type: 'announcement',
        title: 'Annual Sports Day',
        description: 'The annual sports day will be held on December 15th. All parents are invited to attend and cheer for the students.',
        date: '2 weeks ago',
        read: true,
    }
]

export default function NotificationsPage() {
  const role = useRole();
  const { toast } = useToast();

  const handleLeaveAction = (status: 'Approved' | 'Rejected') => {
    // Simulate API call
    toast({
        title: `Leave Request ${status}`,
        description: `The student's leave request has been ${status.toLowerCase()}.`,
    });
    // Here you would typically update the state or refetch data
  };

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
            {notifications.map((notification) => (
               <li key={notification.id} className={cn("flex flex-col items-start gap-4 p-4", !notification.read && 'bg-primary/5')}>
                 <div className="flex w-full items-start gap-4">
                    <div className={cn("h-2.5 w-2.5 shrink-0 rounded-full mt-1.5", !notification.read ? 'bg-primary' : 'bg-muted-foreground/50')} />
                    <div className="flex-grow">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold">{notification.title}</p>
                            <span className="text-xs text-muted-foreground">{notification.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                        {notification.type === 'leave_request' && notification.details && (
                             <p className="text-sm text-muted-foreground font-medium mt-1">{notification.details}</p>
                        )}
                    </div>
                 </div>
                 {notification.type === 'leave_request' && (role === 'teacher' || role === 'admin') && (
                    <div className="pl-8 pt-2 flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleLeaveAction('Approved')}>
                            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                            Approve
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleLeaveAction('Rejected')}>
                             <XCircle className="mr-2 h-4 w-4 text-red-500" />
                            Reject
                        </Button>
                    </div>
                )}
               </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
