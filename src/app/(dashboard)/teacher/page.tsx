
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileText, User, CheckSquare, Users } from 'lucide-react';

const teacherFeatures = [
  {
    title: 'Take Daily Attendance',
    description: 'Mark attendance for your classes for the current day.',
    href: '/teacher/attendance',
    icon: <CheckSquare className="h-8 w-8" />,
  },
  {
    title: 'Student Management',
    description: 'Add, edit, or remove students from your classes.',
    href: '/teacher/students',
    icon: <Users className="h-8 w-8" />,
  },
  {
    title: 'Generate Reports',
    description: 'Create reports for attendance and results.',
    href: '/teacher/reports',
    icon: <FileText className="h-8 w-8" />,
  },
  {
    title: 'Your Profile',
    description: 'View and edit your personal information.',
    href: '/profile',
    icon: <User className="h-8 w-8" />,
  },
];

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your classes, reports, and student interactions.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teacherFeatures.map((feature) => (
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
                  Go to {feature.title}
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
