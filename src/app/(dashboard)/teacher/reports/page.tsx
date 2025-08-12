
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

// Mock Data Generation
const generateMockAttendance = (date: Date, studentCount: number) => {
    const daysInMonth = getDaysInMonth(date);
    const attendance = [];
    const students = Array.from({length: studentCount}, (_, i) => `Student ${i+1}`);
    for (const student of students) {
        for(let i=1; i<=daysInMonth; i++) {
            const day = new Date(date.getFullYear(), date.getMonth(), i);
            if(day.getDay() === 0 || day.getDay() === 6) continue; // Skip weekends
            const status = Math.random() > 0.1 ? 'Present' : 'Absent';
            attendance.push({ student, date: format(day, 'yyyy-MM-dd'), status });
        }
    }
    return attendance.sort((a,b) => a.date.localeCompare(b.date));
}

const generateMockResults = (studentCount: number) => {
    const results = [];
    const students = Array.from({length: studentCount}, (_, i) => ({id: `S${i+1}`, name: `Student ${i+1}`}));
    for(const student of students) {
        const marks = Math.floor(Math.random() * 50) + 50; // Marks between 50-100
        const grade = marks >= 90 ? 'A+' : marks >= 80 ? 'A' : marks >= 70 ? 'B+' : 'B';
        results.push({ ...student, marks, grade });
    }
    return results;
}

type AttendanceRecord = { student: string; date: string; status: 'Present' | 'Absent' };
type ResultRecord = { id: string; name: string; marks: number; grade: string };

export default function ReportsPage() {
    const [attendanceCourse, setAttendanceCourse] = useState('');
    const [attendanceMonth, setAttendanceMonth] = useState('');
    const [resultsCourse, setResultsCourse] = useState('');
    const [resultsMonth, setResultsMonth] = useState('');

    const [attendancePreviewData, setAttendancePreviewData] = useState<AttendanceRecord[] | null>(null);
    const [resultsPreviewData, setResultsPreviewData] = useState<ResultRecord[] | null>(null);

    const handlePreviewAttendance = () => {
        if (!attendanceCourse || !attendanceMonth) return;
        const date = attendanceMonth === 'current' ? new Date() : subMonths(new Date(), 1);
        setAttendancePreviewData(generateMockAttendance(date, 15)); // Mock 15 students
    }

    const handlePreviewResults = () => {
        if (!resultsCourse || !resultsMonth) return;
        setResultsPreviewData(generateMockResults(15));
    }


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
              Generate a report of student attendance for a specific course and
              month.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div>
                    <label htmlFor="course-select-attendance" className="text-sm font-medium">Course</label>
                    <Select value={attendanceCourse} onValueChange={setAttendanceCourse}>
                        <SelectTrigger id="course-select-attendance">
                        <SelectValue placeholder="Select a course" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="C101">Quantum Mechanics</SelectItem>
                        <SelectItem value="C102">Calculus II</SelectItem>
                        <SelectItem value="C103">World War II</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label htmlFor="period-select-attendance" className="text-sm font-medium">Month</label>
                    <Select value={attendanceMonth} onValueChange={setAttendanceMonth}>
                        <SelectTrigger id="period-select-attendance">
                        <SelectValue placeholder="Select month" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="current">Current Month</SelectItem>
                        <SelectItem value="previous">Previous Month</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-end">
                    <Button className="w-full" onClick={handlePreviewAttendance}>
                        <Eye className="mr-2 h-4 w-4" />
                        Preview Report
                    </Button>
                </div>
            </div>
             {attendancePreviewData && (
                <div className="mt-4 border rounded-lg p-4 max-h-96 overflow-y-auto">
                    <h3 className="font-bold mb-2">Attendance Preview for {attendanceCourse} - {format(attendanceMonth === 'current' ? new Date() : subMonths(new Date(), 1), 'MMMM yyyy')}</h3>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Student</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendancePreviewData.map((record, index) => (
                                <TableRow key={index}>
                                    <TableCell>{format(new Date(`${record.date}T00:00:00`), 'PPP')}</TableCell>
                                    <TableCell>{record.student}</TableCell>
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
            <Button disabled={!attendancePreviewData}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Results Report</CardTitle>
            <CardDescription>
              Generate a report of student results for a specific course and month.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label htmlFor="course-select-results" className="text-sm font-medium">Course</label>
                    <Select value={resultsCourse} onValueChange={setResultsCourse}>
                        <SelectTrigger id="course-select-results">
                        <SelectValue placeholder="Select a course" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="C101">Quantum Mechanics</SelectItem>
                        <SelectItem value="C102">Calculus II</SelectItem>
                        <SelectItem value="C103">World War II</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <label htmlFor="exam-select-results" className="text-sm font-medium">Month</label>
                    <Select value={resultsMonth} onValueChange={setResultsMonth}>
                        <SelectTrigger id="exam-select-results">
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
                    <Button className="w-full" onClick={handlePreviewResults}>
                      <Eye className="mr-2 h-4 w-4" />
                      Preview Report
                    </Button>
                </div>
            </div>
              {resultsPreviewData && (
                <div className="mt-4 border rounded-lg p-4 max-h-96 overflow-y-auto">
                    <h3 className="font-bold mb-2">Results Preview for {resultsCourse}</h3>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student ID</TableHead>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Marks</TableHead>
                                <TableHead>Grade</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {resultsPreviewData.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell>{record.id}</TableCell>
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
            <Button disabled={!resultsPreviewData}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
