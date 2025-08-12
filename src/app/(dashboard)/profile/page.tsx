
'use client';

import { useRole } from '@/hooks/use-role';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect, useState } from 'react';
import { Phone, Trash2, Book, Users, Share2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const role = useRole();
  const { toast } = useToast();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subjects, setSubjects] = useState('');
  const [classTeacherInfo, setClassTeacherInfo] = useState('');
  const [instituteName, setInstituteName] = useState('');

  useEffect(() => {
    try {
      const storedEmail = localStorage.getItem('userEmail');
      const storedPhoneKey = role === 'admin' ? 'adminContactNumber' : 'userPhone';
      const storedPhone = localStorage.getItem(storedPhoneKey);
      const storedInstituteName = localStorage.getItem('instituteName');

      if (storedEmail) {
        setEmail(storedEmail);
        // Simple name generation from email for demo
        setName(
          storedEmail
            .split('@')[0]
            .replace('.', ' ')
            .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase())
        );
      }
      if (storedPhone) {
        setPhone(storedPhone);
      }
      if(storedInstituteName) {
        setInstituteName(storedInstituteName);
      }

      if(role === 'teacher') {
        const storedSubjects = localStorage.getItem('teacherSubjects');
        const storedClassTeacherInfo = localStorage.getItem('teacherClassTeacherInfo');
        if (storedSubjects) setSubjects(storedSubjects);
        if (storedClassTeacherInfo) setClassTeacherInfo(storedClassTeacherInfo);
      }
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
  }, [role]);

  const handleSaveChanges = () => {
    try {
      if (role === 'admin') {
         localStorage.setItem('adminContactNumber', phone);
      } else {
        localStorage.setItem('userPhone', phone);
      }
      
       if (role === 'teacher') {
        localStorage.setItem('teacherSubjects', subjects);
        localStorage.setItem('teacherClassTeacherInfo', classTeacherInfo);
      }
      toast({
        title: 'Changes Saved!',
        description: 'Your profile has been updated successfully.',
      });
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
      toast({
        title: 'Error',
        description: 'Failed to save changes.',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteAccount = () => {
     try {
      // Simulate account deletion
      localStorage.clear();
      toast({
        title: 'Account Deleted',
        description: 'Your account has been successfully deleted.',
      });
      router.push('/');
    } catch (error)      console.error('Failed to delete account:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete your account.',
        variant: 'destructive',
      });
    }
  }

  const handleShare = () => {
    const subject = `Check out this great app for schools: Classe`;
    const body = `Hi,\n\nI'm using Classe to manage things at ${instituteName || 'our school'} and I thought you might find it useful.\n\nIt helps with student management, attendance, reporting, and communication between teachers, parents, and students.\n\nYou can check it out here: ${window.location.origin}\n\nBest,`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };


  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">User Profile</h1>
        <p className="text-muted-foreground">
          Manage your account and personal information.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>
            This is your public display name, email address, and contact
            information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue={name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={email} readOnly />
          </div>
          {(role === 'parent' || role === 'teacher' || role === 'admin') && (
            <div className="space-y-2">
              <Label htmlFor="phone">Contact Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          )}
          {role === 'teacher' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="subjects">Teaching Subjects</Label>
                 <div className="relative">
                  <Book className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="subjects"
                    placeholder="e.g., Physics, Mathematics"
                    value={subjects}
                    onChange={(e) => setSubjects(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="classTeacherInfo">Class Teacher Of</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="classTeacherInfo"
                    placeholder="e.g., Class 7, Section A"
                    value={classTeacherInfo}
                    onChange={(e) => setClassTeacherInfo(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </>
          )}
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              defaultValue={
                role ? role.charAt(0).toUpperCase() + role.slice(1) : ''
              }
              readOnly
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSaveChanges}>Save Changes</Button>
        </CardFooter>
      </Card>
      
      {(role === 'admin' || role === 'teacher') && (
        <Card>
            <CardHeader>
                <CardTitle>Grow Your Community</CardTitle>
                <CardDescription>Enjoying Classe? Share it with another school administrator or teacher.</CardDescription>
            </CardHeader>
            <CardFooter>
                <Button variant="outline" onClick={handleShare}>
                    <Share2 className="mr-2 h-4 w-4" /> Share with a Colleague
                </Button>
            </CardFooter>
        </Card>
      )}

      <Card className="border-destructive">
          <CardHeader>
              <CardTitle className="text-destructive">Delete Account</CardTitle>
              <CardDescription>Permanently delete your account and all associated data. This action cannot be undone.</CardDescription>
          </CardHeader>
          <CardFooter>
               <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete My Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                      </Aler      </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDeleteAccount}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
          </CardFooter>
      </Card>
    </div>
  );
}
