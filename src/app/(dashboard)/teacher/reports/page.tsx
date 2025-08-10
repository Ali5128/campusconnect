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
import { Download } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Report Generation</h1>
        <p className="text-muted-foreground">
          Generate and download PDF reports for attendance and results.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Report</CardTitle>
            <CardDescription>
              Generate a report of student attendance for a specific course or
              time period.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="course-select-attendance" className="text-sm font-medium">Course</label>
              <Select>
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
              <label htmlFor="period-select-attendance" className="text-sm font-medium">Time Period</label>
              <Select>
                <SelectTrigger id="period-select-attendance">
                  <SelectValue placeholder="Select time period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Last Month</SelectItem>
                  <SelectItem value="term">Current Term</SelectItem>
                  <SelectItem value="yearly">Full Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Results Report</CardTitle>
            <CardDescription>
              Generate a report of student results for a specific exam or course.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="course-select-results" className="text-sm font-medium">Course</label>
              <Select>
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
              <label htmlFor="exam-select-results" className="text-sm font-medium">Examination</label>
              <Select>
                <SelectTrigger id="exam-select-results">
                  <SelectValue placeholder="Select an exam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="midterm">Mid-Term Exam</SelectItem>
                  <SelectItem value="final">Final Exam</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
