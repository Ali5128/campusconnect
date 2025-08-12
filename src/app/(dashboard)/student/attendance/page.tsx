
'use client';
import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Plane } from 'lucide-react';
import { format, subMonths, getDaysInMonth } from 'date-fns';

const generateMockAttendance = (date: Date) => {
    const daysInMonth = getDaysInMonth(date);
    const attendance = [];
    for(let i=1; i<=daysInMonth; i++) {
        const day = new Date(date.getFullYear(), date.getMonth(), i);
        // Make weekends absent
        if(day.getDay() === 0 || day.getDay() === 6) continue;

        let status = 'Present';
        const random = Math.random();
        if (random < 0.1) {
            status = 'Absent';
        } else if (random < 0.15) {
            status = 'Leave';
        }

        attendance.push({
            date: format(day, 'yyyy-MM-dd'),
            status: status
        })
    }
    return attendance;
}


export default function AttendancePage() {
    const [selectedMonth, setSelectedMonth] = useState('current');
    const [currentMonthData] = useState(generateMockAttendance(new Date()));
    const [previousMonthData] = useState(generateMockAttendance(subMonths(new Date(), 1)));

    const dataToShow = selectedMonth === 'current' ? currentMonthData : previousMonthData;
    const monthLabel = format(selectedMonth === 'current' ? new Date() : subMonths(new Date(), 1), 'MMMM yyyy');

    const totalDays = dataToShow.length;
    const presentDays = dataToShow.filter(d => d.status === 'Present').length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;
    
    const getVariant = (status: string) => {
        if (status === 'Present') return 'default';
        if (status === 'Absent') return 'destructive';
        return 'secondary';
    }

    const getIcon = (status: string) => {
        if (status === 'Present') return <CheckCircle className="h-4 w-4"/>;
        if (status === 'Absent') return <XCircle className="h-4 w-4"/>;
        return <Plane className="h-4 w-4"/>
    }

    const getStatusText = (status: string) => {
        if (status === 'Leave') return 'On Leave';
        return status;
    }


  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
        <p className="text-muted-foreground">
          Review your attendance record for each month.
        </p>
      </header>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Attendance for {monthLabel}</CardTitle>
                <CardDescription>Showing {dataToShow.length} working days.</CardDescription>
            </div>
             <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current">Current Month</SelectItem>
                  <SelectItem value="previous">Previous Month</SelectItem>
                </SelectContent>
              </Select>
        </CardHeader>
        <CardContent>
            <div className="mb-4 p-4 rounded-lg bg-muted flex items-center justify-between">
                <div className="font-semibold">Overall Attendance</div>
                <div className="text-lg font-bold">{presentDays} / {totalDays} days ({attendancePercentage}%)</div>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                 <TableBody>
                   {dataToShow.map((day) => (
                       <TableRow key={day.date}>
                           <TableCell>{format(new Date(`${day.date}T00:00:00`), 'PPP')}</TableCell>
                           <TableCell className="text-right">
                               <Badge variant={getVariant(day.status)} className="flex items-center gap-1 w-28 justify-center ml-auto">
                                   {getIcon(day.status)}
                                   {getStatusText(day.status)}
                               </Badge>
                           </TableCell>
                       </TableRow>
                   ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
