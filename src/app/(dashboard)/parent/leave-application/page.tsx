
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText, Send, Calendar as CalendarIcon, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';
import { Input } from '@/components/ui/input';

export default function LeaveApplicationPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [date, setDate] = useState<DateRange | undefined>();
    const [reason, setReason] = useState('');
    const [childName, setChildName] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!date?.from || !reason || !childName) {
            toast({
                title: 'Missing Information',
                description: 'Please enter child\'s name, select a leave duration, and provide a reason.',
                variant: 'destructive',
            })
            return;
        }

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast({
                title: 'Application Submitted!',
                description: `The leave request for ${childName} has been sent.`,
            })
            // Reset form
            setDate(undefined);
            setReason('');
            setChildName('');
        }, 1500);
    }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <FileText className="h-8 w-8" /> Leave Application for Child
        </h1>
        <p className="text-muted-foreground">
          Submit a leave request for your child for teacher approval.
        </p>
      </header>

      <form onSubmit={handleSubmit}>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Request for Leave of Absence</CardTitle>
            <CardDescription>
              Please fill out the details below for your child's leave request.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="child-name">Child's Name</Label>
                 <div className="relative">
                     <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="child-name" placeholder="e.g., Alex Johnson" className="pl-10" value={childName} onChange={(e) => setChildName(e.target.value)} required />
                  </div>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="leave-dates">Leave Duration</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="leave-dates"
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.from ? (
                        date.to ? (
                            <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                            </>
                        ) : (
                            format(date.from, "LLL dd, y")
                        )
                        ) : (
                        <span>Pick a date range</span>
                        )}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={setDate}
                        numberOfMonths={2}
                    />
                    </PopoverContent>
                </Popover>
            </div>
            <div className="space-y-2">
                <Label htmlFor="reason">Reason for Leave</Label>
                <Textarea id="reason" placeholder="Please provide a detailed reason for the absence..." rows={5} value={reason} onChange={(e) => setReason(e.target.value)} required/>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
                {isLoading && <Send className="mr-2 h-4 w-4 animate-pulse" />}
                {isLoading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
