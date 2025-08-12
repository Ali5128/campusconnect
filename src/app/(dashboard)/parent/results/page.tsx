
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Award, School } from 'lucide-react';

const resultsData = [
    { subject: 'Physics', marks: 85, grade: 'A' },
    { subject: 'Mathematics', marks: 92, grade: 'A+' },
    { subject: 'History', marks: 78, grade: 'B+' },
    { subject: 'English', marks: 88, grade: 'A' },
    { subject: 'Chemistry', marks: 75, grade: 'B' },
]

export default function ResultsPage() {
    const totalMarks = resultsData.reduce((acc, curr) => acc + curr.marks, 0);
    const overallPercentage = (totalMarks / (resultsData.length * 100)) * 100;
    const overallGrade = () => {
        if (overallPercentage >= 90) return 'A+';
        if (overallPercentage >= 80) return 'A';
        if (overallPercentage >= 70) return 'B+';
        if (overallPercentage >= 60) return 'B';
        return 'C';
    }
    const classPosition = 3; // Mock Data
    const institutePosition = 12; // Mock Data


  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <BarChart3 className="h-8 w-8" />
          Child's Results
        </h1>
        <p className="text-muted-foreground">
          A summary of your child's academic performance in the latest term.
        </p>
      </header>

      <Card>
        <CardHeader>
            <CardTitle>Term Examination Results</CardTitle>
            <CardDescription>Here is a breakdown of your child's marks by subject.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4 md:grid-cols-2 mb-6">
                 <Card className="bg-muted/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-medium">Class Position</CardTitle>
                        <Award className="h-5 w-5 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">#{classPosition}</div>
                        <p className="text-xs text-muted-foreground">in their class of 35 students</p>
                    </CardContent>
                </Card>
                 <Card className="bg-muted/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-base font-medium">Institute Position</CardTitle>
                        <School className="h-5 w-5 text-muted-foreground"/>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">#{institutePosition}</div>
                        <p className="text-xs text-muted-foreground">out of 450 students</p>
                    </CardContent>
                </Card>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead className="text-center">Marks Obtained</TableHead>
                        <TableHead className="text-right">Grade</TableHead>
                    </TableRow>
                </TableHeader>
                 <TableBody>
                   {resultsData.map((result) => (
                       <TableRow key={result.subject}>
                           <TableCell className="font-medium">{result.subject}</TableCell>
                           <TableCell className="text-center">{result.marks} / 100</TableCell>
                           <TableCell className="text-right">
                               <Badge>{result.grade}</Badge>
                           </TableCell>
                       </TableRow>
                   ))}
                </TableBody>
            </Table>
            <div className="mt-6 p-4 rounded-lg bg-muted flex items-center justify-between font-bold">
                <div>Overall Performance</div>
                <div className="flex items-center gap-4">
                    <span>Total: {totalMarks} / {resultsData.length * 100}</span>
                    <span>Percentage: {overallPercentage.toFixed(2)}%</span>
                    <span>Grade: <Badge variant="secondary">{overallGrade()}</Badge></span>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
