
'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Check, CheckCircle, XCircle, Trash2, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRole } from '@/hooks/use-role';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';

// Mock data - in a real app, this would come from an API
const initialNotifications = [
    {
        id: 1,
        type: 'leave_request',
        title: 'Leave Application: Alex Johnson',
        description: 'Reason: Attending a family wedding out of town.',
        details: 'Dates: 20 Dec - 22 Dec',
        date: '1 hour ago',
        read: false,
        forRoles: ['teacher', 'admin'],
        actionTaken: null as 'Approved' | 'Rejected' | null,
        sender: 'student',
    },
    {
        id: 2,
        type: 'announcement',
        title: 'Parent-Teacher Meeting',
        description: 'A parent-teacher meeting is scheduled for this Friday at 3:00 PM in the main hall. Please confirm your attendance.',
        date: '2 days ago',
        read: false,
        forRoles: ['teacher', 'parent'],
        actionTaken: null,
        sender: 'teacher',
    },
    {
        id: 3,
        type: 'leave_response_approved',
        title: 'Leave Request Approved',
        description: 'Your leave request for Dec 10-12 has been approved.',
        date: '3 days ago',
        read: false,
        forRoles: ['student'],
        actionTaken: null,
        sender: 'teacher',
    },
    {
        id: 4,
        type: 'leave_response_rejected',
        title: 'Leave Request Rejected',
        description: 'Your leave request for Dec 15 was rejected. Please see the principal.',
        date: '4 days ago',
        read: true,
        forRoles: ['student'],
        actionTaken: null,
        sender: 'teacher',
    },
    {
        id: 5,
        type: 'announcement',
        title: 'Holiday Announcement: Winter Break',
        description: 'The institute will be closed from December 22nd to January 5th for the winter break. Classes will resume on January 8th.',
        date: '5 days ago',
        read: false,
        forRoles: ['teacher', 'student', 'parent', 'admin'],
        actionTaken: null,
        sender: 'admin',
    },
    {
        id: 6,
        type: 'child_absent',
        title: 'Absence Alert: Alex Johnson',
        description: 'Your child, Alex Johnson, was marked absent today, Oct 26, 2024.',
        date: '15 mins ago',
        read: false,
        forRoles: ['parent'],
        actionTaken: null,
        sender: 'system',
    },
    {
        id: 7,
        type: 'child_leave_submitted',
        title: 'Leave Request Submitted for Sarah Doe',
        description: 'A new leave application has been submitted for your child, Sarah Doe, for the dates Dec 20 - Dec 22.',
        date: '2 hours ago',
        read: false,
        forRoles: ['parent'],
        actionTaken: null,
        sender: 'parent',
    },
];

export default function NotificationsPage() {
  const role = useRole();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState(initialNotifications);

  const handleLeaveAction = (id: number, status: 'Approved' | 'Rejected') => {
    setNotifications(notifications.map(n => 
        n.id === id ? { ...n, actionTaken: status } : n
    ));
    toast({
        title: `Leave Request ${status}`,
        description: `The student's leave request has been ${status.toLowerCase()}.`,
    });
  };

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast({
        title: 'Notification Deleted',
        description: 'The notification has been removed.',
    });
  };
  
  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast({
        title: 'All notifications marked as read.',
    });
  }

  const filteredNotifications = notifications.filter(n => role && n.forRoles.includes(role));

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
        <Button onClick={markAllAsRead}><Check className="mr-2 h-4 w-4"/> Mark All as Read</Button>
      </header>

      <Card>
        <CardContent className="p-0">
          <ul className="divide-y">
            {filteredNotifications.length > 0 ? filteredNotifications.map((notification) => (
               <li key={notification.id} className={cn("flex flex-col items-start gap-4 p-4", !notification.read && 'bg-primary/5')}>
                 <div className="flex w-full items-start gap-4">
                    <div className={cn("h-2.5 w-2.5 shrink-0 rounded-full mt-1.5", !notification.read ? 'bg-primary' : 'bg-muted-foreground/50')} />
                    <div className="flex-grow">
                        <div className="flex items-center justify-between">
                             <div className="flex items-center gap-2">
                                <p className="font-semibold">{notification.title}</p>
                                {notification.sender === 'admin' && (
                                    <Badge variant="destructive"><ShieldAlert className="mr-1 h-3 w-3"/> From Admin</Badge>
                                )}
                            </div>
                            <span className="text-xs text-muted-foreground">{notification.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                        {notification.type === 'leave_request' && notification.details && (
                             <p className="text-sm text-muted-foreground font-medium mt-1">{notification.details}</p>
                        )}
                    </div>
                 </div>
                 <div className="pl-8 pt-2 flex items-center gap-2">
                    {notification.type === 'leave_request' && (role === 'teacher' || role === 'admin') && !notification.actionTaken ? (
                        <>
                            <Button variant="outline" size="sm" onClick={() => handleLeaveAction(notification.id, 'Approved')}>
                                <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                                Approve
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleLeaveAction(notification.id, 'Rejected')}>
                                <XCircle className="mr-2 h-4 w-4 text-red-500" />
                                Reject
                            </Button>
                        </>
                    ) : notification.actionTaken ? (
                         <Button variant="outline" size="sm" disabled>
                            {notification.actionTaken === 'Approved' ? <CheckCircle className="mr-2 h-4 w-4 text-green-500" /> : <XCircle className="mr-2 h-4 w-4 text-red-500" />}
                            {notification.actionTaken}
                        </Button>
                    ) : null}

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will permanently delete this notification.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(notification.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                 </div>
               </li>
            )) : (
                <p className="p-6 text-center text-muted-foreground">You have no new notifications.</p>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
