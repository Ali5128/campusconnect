import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Settings, BrainCircuit, User, Users } from 'lucide-react';

const adminFeatures = [
  {
    title: 'Institute Management',
    description: 'Manage teachers, students, and courses.',
    href: '/admin/institute',
    icon: <Settings className="h-8 w-8" />,
  },
  {
    title: 'User Management',
    description: 'View and manage all platform users.',
    href: '/admin/users',
    icon: <Users className="h-8 w-8" />,
  },
  {
    title: 'Smart Suggestions',
    description: 'Get AI-powered optimization suggestions.',
    href: '/admin/suggestions',
    icon: <BrainCircuit className="h-8 w-8" />,
  },
  {
    title: 'Your Profile',
    description: 'View and edit your personal information.',
    href: '/profile',
    icon: <User className="h-8 w-8" />,
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Oversee and manage the entire Classe platform.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {adminFeatures.map((feature) => (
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
