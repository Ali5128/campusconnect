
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
import { useRouter } from 'next/navigation';

export default function AddChildPage() {
    const { toast } = useToast();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        instituteCode: '',
        childName: '',
        class: '',
        section: '',
        rollNumber: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.id]: e.target.value});
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            
            try {
                // In a real app, you'd fetch existing children and append.
                // For this prototype, we'll just store the new one.
                const newChild = {
                    name: formData.childName,
                    class: formData.class,
                    roll: formData.rollNumber,
                    institute: formData.instituteCode // Assuming institute code maps to a name
                };
                const existingChildren = JSON.parse(localStorage.getItem('parentChildren') || '[]');
                localStorage.setItem('parentChildren', JSON.stringify([...existingChildren, newChild]));

                toast({
                    title: 'Child Added Successfully!',
                    description: 'You can now view their dashboard.',
                })
                router.push('/parent');
                router.refresh(); // To trigger re-render on the parent page
            } catch (error) {
                 toast({
                    title: 'Error!',
                    description: 'Could not save child details.',
                    variant: 'destructive',
                })
                console.error("Failed to save to local storage", error);
            }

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
                  <Label htmlFor="instituteCode">Institute Code</Label>
                   <div className="relative">
                     <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input id="instituteCode" placeholder="Enter the institute's unique code" className="pl-10" required onChange={handleChange} value={formData.instituteCode}/>
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="childName">Child's Full Name</Label>
                   <div className="relative">
                     <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="childName" placeholder="e.g., John Doe" className="pl-10" required onChange={handleChange} value={formData.childName}/>
                  </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="class">Class</Label>
                   <div className="relative">
                   <NotebookText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="class" placeholder="e.g., 10th" className="pl-10" required onChange={handleChange} value={formData.class}/>
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="section">Section</Label>
                   <div className="relative">
                   <VenetianMask className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="section" placeholder="e.g., A" className="pl-10" required onChange={handleChange} value={formData.section}/>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rollNumber">Roll Number</Label>
                  <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="rollNumber" placeholder="e.g., S001" className="pl-10" required onChange={handleChange} value={formData.rollNumber}/>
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
