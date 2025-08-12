
'use client';
import { useState } from 'react';
import { SignupForm } from '@/components/auth/signup-form';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

export default function AdminSignupPage() {
    const [showContact, setShowContact] = useState(false);

  return (
     <div className="relative min-h-screen flex items-center justify-center p-4 bg-grid-black/[0.05]">
      <div className="absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <main className="z-10 w-full flex-grow flex flex-col items-center justify-center">
        <Card className="w-full max-w-md shadow-2xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="items-center text-center space-y-2">
            <Icons.logo className="h-12 w-12 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tight">
              Admin Signup
            </CardTitle>
            <CardDescription>
              Create your administrator account for Classe.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignupForm />
          </CardContent>
        </Card>
      </main>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground z-10">
        <p>
          Powered by <span className="font-semibold text-primary">Jello</span>
        </p>
        {!showContact ? (
          <Button variant="link" onClick={() => setShowContact(true)}>
            Contact Us
          </Button>
        ) : (
          <div className="mt-2">
            <a
              href="mailto:shanhyder5128@gmail.com"
              className="underline"
            >
              shanhyder5128@gmail.com
            </a>
            <span className="mx-2">|</span>
            <a href="tel:+923555984534" className="underline">
              +92 355 5984534
            </a>
          </div>
        )}
      </footer>
    </div>
  );
}
