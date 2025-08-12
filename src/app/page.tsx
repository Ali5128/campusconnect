
'use client';

import { useRouter } from 'next/navigation';
import {
  User,
  GraduationCap,
  Users,
  Shield,
  ArrowRight,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import Link from 'next/link';

const roles = [
  {
    name: 'Admin',
    icon: <Shield className="h-8 w-8" />,
    path: '/login',
    signupPath: '/admin/signup',
  },
  {
    name: 'Teacher',
    icon: <GraduationCap className="h-8 w-8" />,
    path: '/login',
  },
  {
    name: 'Student',
    icon: <User className="h-8 w-8" />,
    path: '/login',
  },
  {
    name: 'Parent',
    icon: <Users className="h-8 w-8" />,
    path: '/login',
  },
];

export default function RoleSelectionPage() {
  const router = useRouter();

  const handleRoleSelection = (path: string, role: string) => {
    try {
      localStorage.setItem('userRole', role.toLowerCase());
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
    router.push(path);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-grid-black/[0.05]">
      <div className="absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <main className="z-10 w-full flex-grow flex flex-col items-center justify-center">
        <Card className="w-full max-w-lg shadow-2xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="items-center text-center space-y-2">
            <Icons.logo className="h-12 w-12 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tight">
              Welcome to Classe
            </CardTitle>
            <CardDescription>Please select your role to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roles.map((role) => (
                <Card
                  key={role.name}
                  className="p-4 flex flex-col items-center justify-center text-center hover:shadow-lg hover:scale-105 transition-transform"
                >
                  <div className="p-3 rounded-md bg-primary/10 text-primary mb-2">
                    {role.icon}
                  </div>
                  <h3 className="font-semibold">{role.name}</h3>
                   <div className="flex items-center gap-2 mt-2">
                     <Button variant="ghost" size="sm" onClick={() => handleRoleSelection(role.path, role.name)}>
                        Login <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    {role.signupPath && (
                        <Button asChild variant="link" size="sm">
                            <Link href={role.signupPath} onClick={() => localStorage.setItem('userRole', role.name.toLowerCase())}>Sign Up</Link>
                        </Button>
                    )}
                   </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
