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
import { ArrowRight, BarChart3, CheckCircle, User, UserPlus, Users } from 'lucide-react';

const parentFeatures = [
  {
    title: "Child's Attendance",
    description: "Track your child's attendance in all classes.",
    href: '#',
    icon: <CheckCircle className="h-8 w-8" />,
  },
  {
    title: "Child's Results",
    description: 'Review your child’s academic performance.',
    href: '#',
    icon: <BarChart3 className="h-8 w-8" />,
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

const children = [
    { name: 'Alex Johnson', class: '10th', roll: 'S001', institute: 'Northwood High' },
    { name: 'Mia Williams', class: '8th', roll: 'S015', institute: 'Oakwood Middle' },
]

export default function ParentDashboard() {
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
            <CardDescription>Select a child to view their details.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Roll No.</TableHead>
                <TableHead>Institute</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {children.map((child) => (
                <TableRow key={child.roll}>
                  <TableCell className="font-medium">{child.name}</TableCell>
                  <TableCell>{child.class}</TableCell>
                  <TableCell>{child.roll}</TableCell>
                  <TableCell>{child.institute}</TableCell>
                   <TableCell className="text-right">
                    <Button variant="outline" size="sm">View Dashboard</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                <Button variant="outline" className="w-full" disabled={feature.href === '#'}>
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
