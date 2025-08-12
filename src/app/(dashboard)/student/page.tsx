
'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  User,
  FileText,
  Save,
  Phone,
  Home,
  ClipboardList,
} from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const studentFeatures = [
  {
    title: 'View Attendance',
    description: 'Check your attendance records for all courses.',
    href: '/student/attendance',
    icon: <CheckCircle className="h-8 w-8" />,
    requiresInfo: true,
  },
  {
    title: 'View Results',
    description: 'See your grades and academic performance.',
    href: '/student/results',
    icon: <BarChart3 className="h-8 w-8" />,
    requiresInfo: true,
  },
  {
    title: 'Submit Leave Application',
    description: 'Request leave from your teachers.',
    href: '/student/leave-application',
    icon: <FileText className="h-8 w-8" />,
    requiresInfo: false,
  },
   {
    title: 'Application Summary',
    description: 'View your past leave applications.',
    href: '/student/application-summary',
    icon: <ClipboardList className="h-8 w-8" />,
    requiresInfo: false,
  },
  {
    title: 'Your Profile',
    description: 'View and edit your personal information.',
    href: '/profile',
    icon: <User className="h-8 w-8" />,
    requiresInfo: false,
  },
];

export default function StudentDashboard() {
  const { toast } = useToast();
  const [studentInfo, setStudentInfo] = useState({
    class: '',
    section: '',
    rollNumber: '',
    fatherName: '',
    contactNumber: '',
    address: '',
  });
  const [isInfoSet, setIsInfoSet] = useState(false);

  useEffect(() => {
    try {
      const storedInfo = localStorage.getItem('studentInfo');
      if (storedInfo) {
        setStudentInfo(JSON.parse(storedInfo));
        setIsInfoSet(true);
      }
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
  }, []);

  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setStudentInfo((prev) => ({ ...prev, [id]: value }));
  };

  const handleSaveInfo = () => {
    if (
      studentInfo.class &&
      studentInfo.section &&
      studentInfo.rollNumber &&
      studentInfo.fatherName
    ) {
      try {
        localStorage.setItem('studentInfo', JSON.stringify(studentInfo));
        setIsInfoSet(true);
        toast({
          title: 'Information Saved!',
          description: 'You can now access your attendance and results.',
        });
      } catch (error) {
        console.error('Failed to save to localStorage:', error);
        toast({
            title: 'Error',
            description: 'Failed to save information.',
            variant: 'destructive',
        })
      }
    } else {
      toast({
        title: 'Incomplete Information',
        description: 'Please fill out all required fields.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
        <p className="text-muted-foreground">
          Your personal space for academic tracking and information.
        </p>
      </header>

      {!isInfoSet && (
        <Card>
          <CardHeader>
            <CardTitle>Verify Your Identity</CardTitle>
            <CardDescription>
              Please provide your class details to access your academic
              information. Required fields are marked with an asterisk (*).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="fatherName">Father's Name *</Label>
                 <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                    id="fatherName"
                    placeholder="e.g., John Smith"
                    value={studentInfo.fatherName}
                    onChange={handleInfoChange}
                    className="pl-10"
                    required
                    />
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="rollNumber">Roll Number *</Label>
                <Input
                  id="rollNumber"
                  placeholder="e.g., S001"
                  value={studentInfo.rollNumber}
                  onChange={handleInfoChange}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="class">Class *</Label>
                <Input
                  id="class"
                  placeholder="e.g., 10th"
                  value={studentInfo.class}
                  onChange={handleInfoChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="section">Section *</Label>
                <Input
                  id="section"
                  placeholder="e.g., A"
                  value={studentInfo.section}
                  onChange={handleInfoChange}
                  required
                />
              </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="contactNumber">Contact Number (Optional)</Label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                        id="contactNumber"
                        type="tel"
                        placeholder="Your phone number"
                        value={studentInfo.contactNumber}
                        onChange={handleInfoChange}
                        className="pl-10"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address">Address (Optional)</Label>
                     <div className="relative">
                        <Home className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                        id="address"
                        placeholder="Input your address"
                        value={studentInfo.address}
                        onChange={handleInfoChange}
                        className="pl-10"
                        />
                    </div>
                </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSaveInfo}>
              <Save className="mr-2 h-4 w-4" /> Save & Continue
            </Button>
          </CardFooter>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentFeatures.map((feature) => (
          <Card
            key={feature.title}
            className="flex flex-col transition-transform hover:scale-105 hover:shadow-lg"
          >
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
                <Button
                  variant="outline"
                  className="w-full"
                  disabled={feature.requiresInfo && !isInfoSet}
                >
                  {feature.title.includes('Profile')
                    ? 'Go to Profile'
                    : 'View Details'}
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
