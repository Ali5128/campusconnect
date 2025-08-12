
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Icons } from '@/components/icons';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-grid-black/[0.05]">
      <div className="absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <main className="z-10 w-full flex-grow flex flex-col items-center justify-center">
        <Card className="w-full max-w-2xl shadow-2xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="items-center text-center space-y-2">
            <Icons.logo className="h-12 w-12 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tight">
              About Us
            </CardTitle>
            <CardDescription>
              This app/webapp is powered by Jello.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground space-y-4">
            <p>
              Jello a company from Skardu Gilgit Baltistan which provided
              following services:
            </p>
            <ul className="list-disc list-inside inline-block text-left">
              <li>Web Development</li>
              <li>App/webapp Development</li>
              <li>AI Asistant Development</li>
              <li>AI chatbot Development</li>
              <li>Prompt Engineering services</li>
            </ul>
          </CardContent>
          <div className="flex justify-center p-6">
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
