
'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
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
import { useState, useEffect } from 'react';


const parentFeatures = [
  {
    title: "Child's Attendance",
    description: "Track your child's attendance in all classes.",
    href: '/parent/attendance',
    icon: <CheckCircle className="h-8 w-8" />,
    requiresChild: true,
  },
  {
    title: "Child's Results",
    description: 'Review your child’s academic performance.',
    href: '/parent/results',
    icon: <BarChart3 className="h-8 w-8" />,
    requiresChild: true,
  },
  {
    title: 'Submit Leave Application',
    description: 'Request leave for your child from their teachers.',
    href: '/parent/leave-application',
    icon: <FileText className="h-8 w-8" />,
    requiresChild: false,
  },
    {
    title: 'Add Another Child',
    description: 'Manage another child from this account.',
    href: '/parent/add-child',
    icon: <UserPlus className="h-8 w-8" />,
    requiresChild: false,
  },
  {
    title: 'Your Profile',
    description: 'View and edit your personal information.',
    href: '/profile',
    icon: <User className="h-8 w-8" />,
    requiresChild: false,
  },
];

const initialChildren: { name: string; class: string; roll: string; institute: string; }[] = [
    // Mock data, initially empty until user adds a child
];

export default function ParentDashboard() {
  const { toast } = useToast();
  const [children, setChildren] = useState(initialChildren);
  const [isChildAdded, setIsChildAdded] = useState(false);

  useEffect(() => {
    try {
        const storedChildren = localStorage.getItem('parentChildren');
        if (storedChildren) {
            const parsedChildren = JSON.parse(storedChildren);
            if(parsedChildren.length > 0) {
                setChildren(parsedChildren);
                setIsChildAdded(true);
            }
        }
    } catch (error) {
        console.error('Failed to access localStorage:', error);
    }
  }, []);

  const handleDeleteChild = (roll: string) => {
    const updatedChildren = children.filter(child => child.roll !== roll);
    setChildren(updatedChildren);
    try {
        localStorage.setItem('parentChildren', JSON.stringify(updatedChildren));
    } catch(e) {
        console.error(e);
    }

    if(updatedChildren.length === 0) {
        setIsChildAdded(false);
    }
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
        
      {isChildAdded ? (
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
      ) : (
        <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><UserPlus className="h-6 w-6"/> Link Your Child's Account</CardTitle>
                <CardDescription>To get started, please add your child's information. You'll need their institute code, name, class, and roll number to link their account to your dashboard.</CardDescription>
            </CardHeader>
            <CardFooter>
                <Button asChild>
                    <Link href="/parent/add-child">
                        <UserPlus className="mr-2 h-4 w-4"/>
                        Add Child Now
                    </Link>
                </Button>
            </CardFooter>
        </Card>
      )}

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
                <Button 
                    variant="outline" 
                    className="w-full"
                    disabled={feature.requiresChild && !isChildAdded}
                >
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
