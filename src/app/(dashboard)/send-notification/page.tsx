
'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Trash2, Users, User, Bell } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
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
import { formatRelative } from 'date-fns';
import { useRole } from '@/hooks/use-role';
import type { Role } from '@/lib/types';
import { Badge } from '@/components/ui/badge';


const initialSentNotifications = [
    { id: 1, message: 'The annual sports day will be held next Friday. All students are requested to participate.', sentTo: ['Students', 'Parents'], date: new Date(Date.now() - 1000 * 60 * 60 * 2), sender: 'admin' as Role },
    { id: 2, message: 'Parent-Teacher meeting scheduled for this Saturday at 10 AM to discuss term results.', sentTo: ['Parents'], date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), sender: 'teacher' as Role },
];


export default function SendNotificationPage() {
    const { toast } = useToast();
    const role = useRole();
    const [message, setMessage] = useState('');
    const [sentTo, setSentTo] = useState<string[]>([]);
    const [sentNotifications, setSentNotifications] = useState(initialSentNotifications);
    const [isLoading, setIsLoading] = useState(false);

    const handleAudienceChange = (audience: string) => {
        setSentTo(prev => 
            prev.includes(audience) 
            ? prev.filter(a => a !== audience) 
            : [...prev, audience]
        );
    }

    const handleSubmit = () => {
        if (!message || sentTo.length === 0) {
            toast({
                title: 'Missing Information',
                description: 'Please write a message and select an audience.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            const newNotification = { id: Date.now(), message, sentTo, date: new Date(), sender: role };
            setSentNotifications(prev => [newNotification, ...prev]);
            toast({
                title: 'Notification Sent!',
                description: `Your message has been sent to: ${sentTo.join(', ')}.`
            });
            setMessage('');
            setSentTo([]);
            setIsLoading(false);
        }, 1000);
    }

    const handleDelete = (id: number) => {
        setSentNotifications(prev => prev.filter(n => n.id !== id));
        toast({
            title: 'Notification Deleted',
            description: 'The sent notification has been removed from history.'
        });
    }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Send className="h-8 w-8" /> Send Notification
        </h1>
        <p className="text-muted-foreground">
          Broadcast announcements to students, parents, and other users.
        </p>
      </header>
      
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Compose Notification</CardTitle>
                <CardDescription>Write your message and select who should receive it.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                        id="message" 
                        placeholder="Type your announcement here..." 
                        rows={6}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </div>
                 <div className="space-y-2">
                    <Label>Audience</Label>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                         <div className="flex items-center space-x-2">
                            <Checkbox id="students" checked={sentTo.includes('Students')} onCheckedChange={() => handleAudienceChange('Students')} />
                            <Label htmlFor="students" className="font-normal flex items-center gap-1.5"><User className="h-4 w-4"/> Students</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="parents" checked={sentTo.includes('Parents')} onCheckedChange={() => handleAudienceChange('Parents')} />
                            <Label htmlFor="parents" className="font-normal flex items-center gap-1.5"><Users className="h-4 w-4"/> Parents</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="teachers" checked={sentTo.includes('Teachers')} onCheckedChange={() => handleAudienceChange('Teachers')} />
                            <Label htmlFor="teachers" className="font-normal flex items-center gap-1.5"><User className="h-4 w-4"/> Teachers</Label>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSubmit} disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send Notification'}
                    <Send className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Sent History</CardTitle>
                <CardDescription>A log of your previously sent notifications.</CardDescription>
            </CardHeader>
            <CardContent>
                {sentNotifications.length > 0 ? (
                    <ul className="space-y-4 max-h-96 overflow-y-auto pr-2">
                        {sentNotifications.map(notification => (
                            <li key={notification.id} className="flex items-start justify-between gap-4 p-3 rounded-lg border">
                               <div className="flex items-start gap-3">
                                   <div className="p-2 bg-primary/10 rounded-full mt-1">
                                        <Bell className="h-4 w-4 text-primary"/>
                                   </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                                        <div className="text-xs text-muted-foreground mt-2">
                                            Sent to <span className="font-semibold">{notification.sentTo.join(', ')}</span> by <Badge variant="secondary" className="capitalize">{notification.sender}</Badge> - {formatRelative(notification.date, new Date())}
                                        </div>
                                    </div>
                               </div>
                               <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This will permanently delete this notification from your history.
                                        </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDelete(notification.id)}>Delete</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-center text-muted-foreground py-8">No notifications sent yet.</p>
                )}
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
