import { LoginForm } from '@/components/auth/login-form';
import { Icons } from '@/components/icons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center space-y-4">
          <Icons.logo className="h-12 w-12 text-primary" />
          <CardTitle className="text-3xl font-bold tracking-tight">
            Welcome to CampusConnect
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </main>
  );
}
