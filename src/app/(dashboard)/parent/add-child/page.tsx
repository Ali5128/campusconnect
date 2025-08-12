'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus, Building, Hash, NotebookText, VenetianMask } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AddChildPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast({
                title: 'Child Added Successfully!',
                description: 'You can now view their dashboard.',
            })
            // Here you would typically redirect or clear the form
        }, 1500);
    }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <UserPlus className="h-8 w-8" /> Add a Child
        </h1>
        <p className="text-muted-foreground">
          Link a new child to your account to monitor their progress.
        </p>
      </header>

      <form onSubmit={handleSubmit}>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Child's Information</CardTitle>
            <CardDescription>
              Please enter the details provided by the institute.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                  <Label htmlFor="institute-code">Institute Code</Label>
                   <div className="relative">
                     <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input id="institute-code" placeholder="Enter the institute's unique code" className="pl-10" required />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="child-name">Child's Full Name</Label>
                   <div className="relative">
                     <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="child-name" placeholder="e.g., John Doe" className="pl-10" required />
                  </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="class">Class</Label>
                   <div className="relative">
                   <NotebookText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="class" placeholder="e.g., 10th" className="pl-10" required/>
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="section">Section</Label>
                   <div className="relative">
                   <VenetianMask className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="section" placeholder="e.g., A" className="pl-10" required/>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roll-number">Roll Number</Label>
                  <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="roll-number" placeholder="e.g., S001" className="pl-10" required/>
                  </div>
                </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Adding Child...' : 'Add Child'}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
