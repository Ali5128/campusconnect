
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { ClipboardList, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data for previous applications
const previousApplications = [
  {
    id: 1,
    date: '2023-11-15',
    status: 'Approved',
    reason: 'Family function in another city. Will be back by the 18th.',
    duration: 'Nov 15, 2023 - Nov 17, 2023',
  },
  {
    id: 2,
    date: '2023-10-20',
    status: 'Rejected',
    reason: 'Feeling unwell, doctor advised rest.',
    duration: 'Oct 20, 2023',
  },
  {
    id: 3,
    date: '2023-09-05',
    status: 'Approved',
    reason: 'Attending a national science competition.',
    duration: 'Sep 05, 2023 - Sep 08, 2023',
  },
];

export default function ApplicationSummaryPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <ClipboardList className="h-8 w-8" /> Application Summary
        </h1>
        <p className="text-muted-foreground">
          Review the history of your submitted leave applications.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Previous Applications</CardTitle>
          <CardDescription>
            Here is a list of all your past leave requests and their status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {previousApplications.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {previousApplications.map((app) => (
                <AccordionItem value={`item-${app.id}`} key={app.id}>
                  <AccordionTrigger>
                    <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex items-center gap-4">
                             {app.status === 'Approved' ? (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                             ) : (
                                <XCircle className="h-5 w-5 text-red-500" />
                             )}
                            <div className="text-left">
                                <p className="font-semibold">Leave Request: {app.duration}</p>
                                <p className="text-sm text-muted-foreground">Submitted on: {new Date(app.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                      <Badge
                        variant={
                          app.status === 'Approved' ? 'default' : 'destructive'
                        }
                        className="ml-auto"
                      >
                        {app.status}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pl-14">
                    <p className="text-muted-foreground"><span className="font-semibold text-foreground">Reason:</span> {app.reason}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
             <p className="p-6 text-center text-muted-foreground">You have not submitted any applications yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
