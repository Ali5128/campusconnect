
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CheckSquare, AlertTriangle, BookUser, Send, Plane } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

const studentNames = [
    'Liam Smith', 'Olivia Johnson', 'Noah Williams', 'Emma Brown', 'Oliver Jones', 
    'Ava Garcia', 'Elijah Miller', 'Sophia Davis', 'William Rodriguez', 'Isabella Martinez',
    'James Hernandez', 'Charlotte Lopez', 'Benjamin Gonzalez', 'Amelia Wilson', 'Lucas Anderson'
];

// Simulate one student having an approved leave
const studentOnLeave = 'Olivia Johnson';

const generateStudents = (className: string, section: string) => {
    return studentNames.map((name, i) => ({
        id: `S${100 + i}`,
        roll: `${10 + i}`,
        name: name,
        class: className,
        section: section,
        status: name === studentOnLeave ? 'Leave' : 'Pending' as 'Present' | 'Absent' | 'Pending' | 'Leave',
    }));
}
type Student = ReturnType<typeof generateStudents>[0];


export default function TakeAttendancePage() {
    const { toast } = useToast();
    const [hasSubjects, setHasSubjects] = useState<boolean | undefined>(undefined);
    const [className, setClassName] = useState('');
    const [section, setSection] = useState('');
    const [students, setStudents] = useState<Student[]>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const today = format(new Date(), 'yyyy-MM-dd');
    
    useEffect(() => {
        try {
            const storedSubjects = localStorage.getItem('teacherSubjects');
            setHasSubjects(!!storedSubjects && storedSubjects.length > 0);

            const attendanceKey = `attendance-${today}-${className}-${section}`;
            const storedAttendance = localStorage.getItem(attendanceKey);
             if (storedAttendance) {
                setStudents(JSON.parse(storedAttendance));
                setIsSubmitted(true);
            }

        } catch (error) {
            console.error('Failed to access localStorage:', error);
            setHasSubjects(false);
        }
    }, [today, className, section]);

    const handleFetchStudents = () => {
        if (!className || !section) {
            toast({ title: 'Class and Section required', description: 'Please enter both class and section.', variant: 'destructive' });
            return;
        }
        setStudents(generateStudents(className, section));
    }

    const handleStatusChange = (studentId: string, status: 'Present' | 'Absent') => {
        setStudents(students.map(s => s.id === studentId ? { ...s, status } : s));
    }
    
    const handleSubmit = () => {
        const allMarked = students.every(s => s.status !== 'Pending');
        if(!allMarked) {
             toast({ title: 'Incomplete Attendance', description: 'Please mark attendance for all students.', variant: 'destructive' });
            return;
        }
        
        try {
            const attendanceKey = `attendance-${today}-${className}-${section}`;
            localStorage.setItem(attendanceKey, JSON.stringify(students));
            setIsSubmitted(true);
            toast({ title: 'Attendance Submitted!', description: `Attendance for ${className} - ${section} has been recorded.` });
        } catch(error) {
            console.error('Failed to save to localStorage:', error);
            toast({ title: 'Error', description: 'Could not save attendance data.', variant: 'destructive' });
        }
    }


    if (hasSubjects === undefined) {
        return <div>Loading...</div>; // Or a skeleton loader
    }

    if (!hasSubjects) {
        return (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Profile Incomplete</AlertTitle>
                <AlertDescription>
                    You must specify your teaching subjects in your profile before you can take attendance. 
                    Please <Link href="/profile" className="font-bold underline">update your profile</Link>.
                </AlertDescription>
            </Alert>
        );
    }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <CheckSquare className="h-8 w-8" /> Take Daily Attendance
        </h1>
        <p className="text-muted-foreground">
          Mark attendance for the date: {format(new Date(), 'PPP')}
        </p>
      </header>

      <Card>
          <CardHeader>
              <CardTitle>Select Class</CardTitle>
              <CardDescription>Enter the class and section to load the student list. You can only submit once per day for each class.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-end gap-4">
             <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="className">Class</Label>
                    <Input id="className" placeholder="e.g., 10th" value={className} onChange={(e) => setClassName(e.target.value)} disabled={students.length > 0}/>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="section">Section</Label>
                    <Input id="section" placeholder="e.g., A" value={section} onChange={(e) => setSection(e.target.value)} disabled={students.length > 0}/>
                </div>
            </div>
            <Button onClick={handleFetchStudents} disabled={students.length > 0 || !className || !section}>
                <BookUser className="mr-2 h-4 w-4" />
                Fetch Students
            </Button>
          </CardContent>
      </Card>

      {students.length > 0 && (
          <Card>
              <CardHeader>
                  <CardTitle>Mark Attendance for {className} - {section}</CardTitle>
                  <CardDescription>
                      {isSubmitted 
                        ? 'Attendance has already been submitted for this class today.'
                        : 'Select "Present" or "Absent" for each student. Approved leaves are marked automatically.'
                      }
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Roll No.</TableHead>
                              <TableHead>Student Name</TableHead>
                              <TableHead className="text-right">Status</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {students.map((student) => (
                              <TableRow key={student.id}>
                                  <TableCell>{student.roll}</TableCell>
                                  <TableCell className="font-medium">{student.name}</TableCell>
                                  <TableCell className="text-right">
                                      {isSubmitted || student.status === 'Leave' ? (
                                        <Badge variant={student.status === 'Present' ? 'default' : student.status === 'Absent' ? 'destructive' : 'secondary'}>{student.status}</Badge>
                                      ) : (
                                        <RadioGroup 
                                            defaultValue="pending" 
                                            className="justify-end"
                                            onValueChange={(value: 'Present' | 'Absent') => handleStatusChange(student.id, value)}
                                            disabled={student.status === 'Leave'}
                                        >
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="Present" id={`present-${student.id}`} />
                                                <Label htmlFor={`present-${student.id}`}>Present</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="Absent" id={`absent-${student.id}`} />
                                                <Label htmlFor={`absent-${student.id}`}>Absent</Label>
                                            </div>
                                        </RadioGroup>
                                      )}
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </CardContent>
              <CardFooter>
                  <Button onClick={handleSubmit} disabled={isSubmitted}>
                      <Send className="mr-2 h-4 w-4" />
                      Submit Attendance
                  </Button>
              </CardFooter>
          </Card>
      )}

    </div>
  );
}
