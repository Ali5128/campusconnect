
'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ArrowRight, BarChart3, CheckCircle, User, UserPlus, Users, Trash2, FileText } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';


const parentFeatures = [
  {
    title: "Child's Attendance",
    description: "Track your child's attendance in all classes.",
    href: '/parent/attendance',
    icon: <CheckCircle className="h-8 w-8" />,
  },
  {
    title: "Child's Results",
    description: 'Review your child’s academic performance.',
    href: '/parent/results',
    icon: <BarChart3 className="h-8 w-8" />,
  },
  {
    title: 'Submit Leave Application',
    description: 'Request leave for your child from their teachers.',
    href: '/parent/leave-application',
    icon: <FileText className="h-8 w-8" />,
  },
    {
    title: 'Add Another Child',
    description: 'Manage another child from this account.',
    href: '/parent/add-child',
    icon: <UserPlus className="h-8 w-8" />,
  },
  {
    title: 'Your Profile',
    description: 'View and edit your personal information.',
    href: '/profile',
    icon: <User className="h-8 w-8" />,
  },
];

const initialChildren = [
    { name: 'Alex Johnson', class: '10th', roll: 'S001', institute: 'Northwood High' },
    { name: 'Mia Williams', class: '8th', roll: 'S015', institute: 'Oakwood Middle' },
]

export default function ParentDashboard() {
  const { toast } = useToast();
  const [children, setChildren] = useState(initialChildren);

  const handleDeleteChild = (roll: string) => {
    // Simulate API call to delete child
    setChildren(children.filter(child => child.roll !== roll));
    toast({
        title: 'Child Removed',
        description: 'The child has been removed from your dashboard.',
    });
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Parent Dashboard</h1>
        <p className="text-muted-foreground">
          Stay updated on your child's academic journey.
        </p>
      </header>
        
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="h-6 w-6"/> Your Children</CardTitle>
            <CardDescription>Select a child to view their details or remove them from your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Roll No.</TableHead>
                <TableHead>Institute</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {children.map((child) => (
                <TableRow key={child.roll}>
                  <TableCell className="font-medium">{child.name}</TableCell>
                  <TableCell>{child.class}</TableCell>
                  <TableCell>{child.roll}</TableCell>
                  <TableCell>{child.institute}</TableCell>
                   <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm">View Dashboard</Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                         <Button variant="destructive" size="icon">
                           <Trash2 className="h-4 w-4" />
                         </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will remove {child.name} from your dashboard. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteChild(child.roll)}>Remove</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {parentFeatures.map((feature) => (
          <Card key={feature.title} className="flex flex-col transition-transform hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 rounded-md bg-primary/10 text-primary">
                {feature.icon}
              </div>
              <div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Link href={feature.href} className="w-full">
                <Button variant="outline" className="w-full">
                  {feature.title.includes('Profile') ? 'Go to Profile' : 
                   feature.title.includes('Add') ? 'Add Child' : 'View Details'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
