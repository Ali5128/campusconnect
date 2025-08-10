import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BarChart3, CheckCircle, User } from 'lucide-react';

const studentFeatures = [
  {
    title: 'View Attendance',
    description: 'Check your attendance records for all courses.',
    href: '#',
    icon: <CheckCircle className="h-8 w-8" />,
  },
  {
    title: 'View Results',
    description: 'See your grades and academic performance.',
    href: '#',
    icon: <BarChart3 className="h-8 w-8" />,
  },
  {
    title: 'Your Profile',
    description: 'View and edit your personal information.',
    href: '/profile',
    icon: <User className="h-8 w-8" />,
  },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
        <p className="text-muted-foreground">
          Your personal space for academic tracking and information.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentFeatures.map((feature) => (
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
                  {feature.title === 'Your Profile' ? 'Go to Profile' : 'View Details'}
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
