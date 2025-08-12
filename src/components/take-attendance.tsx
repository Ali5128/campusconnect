
'use client';

import { useEffect, useState } from 'react';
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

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

interface TakeAttendanceProps {
    className: string;
    section: string;
    subject?: string; // Optional: for period-wise attendance
}

export function TakeAttendance({ className, section, subject }: TakeAttendanceProps) {
    const { toast } = useToast();
    const [students, setStudents] = useState<Student[]>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const today = format(new Date(), 'yyyy-MM-dd');
    
    useEffect(() => {
        // Generate a unique key for storing attendance
        const attendanceKey = `attendance-${today}-${className}-${section}${subject ? `-${subject}` : ''}`;
        
        const checkStoredAttendance = () => {
            try {
                const storedAttendance = localStorage.getItem(attendanceKey);
                 if (storedAttendance) {
                    setStudents(JSON.parse(storedAttendance));
                    setIsSubmitted(true);
                } else {
                    setStudents(generateStudents(className, section));
                    setIsSubmitted(false);
                }
            } catch (error) {
                console.error('Failed to access localStorage:', error);
                setStudents(generateStudents(className, section));
            }
        };
        checkStoredAttendance();
    }, [today, className, section, subject]);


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
            const attendanceKey = `attendance-${today}-${className}-${section}${subject ? `-${subject}` : ''}`;
            localStorage.setItem(attendanceKey, JSON.stringify(students));
            setIsSubmitted(true);
            toast({ title: 'Attendance Submitted!', description: `Attendance for ${className} - ${section} has been recorded.` });
        } catch(error) {
            console.error('Failed to save to localStorage:', error);
            toast({ title: 'Error', description: 'Could not save attendance data.', variant: 'destructive' });
        }
    }


  return (
    <div className="space-y-6">
      {students.length > 0 && (
          <Card>
              <CardHeader>
                  <CardTitle>Mark Attendance for {className} - {section} {subject && `(${subject})`}</CardTitle>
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
                                            value={student.status}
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
