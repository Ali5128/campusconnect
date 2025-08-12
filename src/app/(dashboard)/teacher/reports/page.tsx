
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download, Eye } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format, subMonths, getDaysInMonth } from 'date-fns';
import { Label } from '@/components/ui/label';

// Mock Data Generation
const studentNames = [
    'Liam Smith', 'Olivia Johnson', 'Noah Williams', 'Emma Brown', 'Oliver Jones', 
    'Ava Garcia', 'Elijah Miller', 'Sophia Davis', 'William Rodriguez', 'Isabella Martinez',
    'James Hernandez', 'Charlotte Lopez', 'Benjamin Gonzalez', 'Amelia Wilson', 'Lucas Anderson'
];

const generateMockAttendance = (date: Date, className: string, section: string) => {
    const daysInMonth = getDaysInMonth(date);
    const attendance = [];
    const students = studentNames.map((name, i) => ({
        id: `S${100 + i}`,
        roll: `${10 + i}`,
        name: name,
        class: className,
        section: section,
    }));

    for(let i=1; i<=daysInMonth; i++) {
        const day = new Date(date.getFullYear(), date.getMonth(), i);
        if(day.getDay() === 0 || day.getDay() === 6) continue; // Skip weekends
        
        for (const student of students) {
             const status = Math.random() > 0.1 ? 'Present' : 'Absent';
             attendance.push({ 
                 ...student,
                 date: format(day, 'yyyy-MM-dd'),
                 status 
            });
        }
    }
    return attendance.sort((a,b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name));
}

const generateMockResults = (className: string, section: string) => {
    const results = [];
     const students = studentNames.map((name, i) => ({
        id: `S${100 + i}`,
        roll: `${10 + i}`,
        name: name,
        class: className,
        section: section,
    }));
    for(const student of students) {
        const marks = Math.floor(Math.random() * 50) + 50; // Marks between 50-100
        const grade = marks >= 90 ? 'A+' : marks >= 80 ? 'A' : marks >= 70 ? 'B+' : 'B';
        results.push({ ...student, marks, grade });
    }
    return results;
}

type AttendanceRecord = { studentId: string; roll: string; studentName: string; class: string; section: string; date: string; status: 'Present' | 'Absent' };
type ResultRecord = { id: string; roll: string; name: string; class: string; section: string; marks: number; grade: string };

export default function ReportsPage() {
    const [attendanceMonth, setAttendanceMonth] = useState('');
    const [attendanceClass, setAttendanceClass] = useState('');
    const [attendanceSection, setAttendanceSection] = useState('');

    const [resultsMonth, setResultsMonth] = useState('');
    const [resultsClass, setResultsClass] = useState('');
    const [resultsSection, setResultsSection] = useState('');

    const [attendancePreviewData, setAttendancePreviewData] = useState<any[] | null>(null);
    const [resultsPreviewData, setResultsPreviewData] = useState<ResultRecord[] | null>(null);

    const handlePreviewAttendance = () => {
        if (!attendanceMonth || !attendanceClass || !attendanceSection) return;
        const date = attendanceMonth === 'current' ? new Date() : subMonths(new Date(), 1);
        setAttendancePreviewData(generateMockAttendance(date, attendanceClass, attendanceSection)); 
    }

    const handlePreviewResults = () => {
        if (!resultsMonth || !resultsClass || !resultsSection) return;
        setResultsPreviewData(generateMockResults(resultsClass, resultsSection));
    }
    
    const isAttendanceFormComplete = attendanceMonth && attendanceClass && attendanceSection;
    const isResultsFormComplete = resultsMonth && resultsClass && resultsSection;


  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Report Generation</h1>
        <p className="text-muted-foreground">
          Generate and download PDF reports for attendance and results.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Report</CardTitle>
            <CardDescription>
              Select the class, section, and month to generate an attendance report.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <div>
                    <Label htmlFor="attendance-class">Class</Label>
                    <Select value={attendanceClass} onValueChange={setAttendanceClass}>
                        <SelectTrigger id="attendance-class">
                        <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="10th">10th</SelectItem>
                        <SelectItem value="11th">11th</SelectItem>
                        <SelectItem value="12th">12th</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label htmlFor="attendance-section">Section</Label>
                    <Select value={attendanceSection} onValueChange={setAttendanceSection}>
                        <SelectTrigger id="attendance-section">
                        <SelectValue placeholder="Select section" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label htmlFor="attendance-month">Month</Label>
                    <Select value={attendanceMonth} onValueChange={setAttendanceMonth}>
                        <SelectTrigger id="attendance-month">
                        <SelectValue placeholder="Select month" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="current">Current Month</SelectItem>
                        <SelectItem value="previous">Previous Month</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-end">
                    <Button className="w-full" onClick={handlePreviewAttendance} disabled={!isAttendanceFormComplete}>
                        <Eye className="mr-2 h-4 w-4" />
                        Preview Report
                    </Button>
                </div>
            </div>
             {attendancePreviewData && (
                <div className="mt-4 border rounded-lg p-4 max-h-96 overflow-y-auto">
                    <h3 className="font-bold mb-2">Attendance Preview for {attendanceClass} - {attendanceSection} ({format(attendanceMonth === 'current' ? new Date() : subMonths(new Date(), 1), 'MMMM yyyy')})</h3>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Student ID</TableHead>
                                <TableHead>Roll No.</TableHead>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendancePreviewData.map((record, index) => (
                                <TableRow key={index}>
                                    <TableCell>{format(new Date(`${record.date}T00:00:00`), 'PPP')}</TableCell>
                                    <TableCell>{record.id}</TableCell>
                                    <TableCell>{record.roll}</TableCell>
                                    <TableCell>{record.name}</TableCell>
                                    <TableCell>
                                        <Badge variant={record.status === 'Present' ? 'default' : 'destructive'}>{record.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <Button disabled={!isAttendanceFormComplete}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Results Report</CardTitle>
            <CardDescription>
               Select the class, section, and month to generate a results report.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="results-class">Class</Label>
                    <Select value={resultsClass} onValueChange={setResultsClass}>
                        <SelectTrigger id="results-class">
                        <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="10th">10th</SelectItem>
                        <SelectItem value="11th">11th</SelectItem>
                        <SelectItem value="12th">12th</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label htmlFor="results-section">Section</Label>
                    <Select value={resultsSection} onValueChange={setResultsSection}>
                        <SelectTrigger id="results-section">
                        <SelectValue placeholder="Select section" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label htmlFor="results-month">Month</Label>
                    <Select value={resultsMonth} onValueChange={setResultsMonth}>
                        <SelectTrigger id="results-month">
                        <SelectValue placeholder="Select month" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="current">Current Month</SelectItem>
                            <SelectItem value="previous">Previous Month</SelectItem>
                            <SelectItem value="2monthsago">2 Months Ago</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-end">
                    <Button className="w-full" onClick={handlePreviewResults} disabled={!isResultsFormComplete}>
                      <Eye className="mr-2 h-4 w-4" />
                      Preview Report
                    </Button>
                </div>
            </div>
              {resultsPreviewData && (
                <div className="mt-4 border rounded-lg p-4 max-h-96 overflow-y-auto">
                    <h3 className="font-bold mb-2">Results Preview for {resultsClass} - {resultsSection}</h3>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student ID</TableHead>
                                <TableHead>Roll No.</TableHead>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Marks</TableHead>
                                <TableHead>Grade</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {resultsPreviewData.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell>{record.id}</TableCell>
                                    <TableCell>{record.roll}</TableCell>
                                    <TableCell>{record.name}</TableCell>
                                    <TableCell>{record.marks}</TableCell>
                                    <TableCell><Badge>{record.grade}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <Button disabled={!isResultsFormComplete}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
