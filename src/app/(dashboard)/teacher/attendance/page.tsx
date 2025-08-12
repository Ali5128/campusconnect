
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, CheckSquare } from 'lucide-react';
import { TeacherClassSelector } from '@/components/teacher-class-selector';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TakeAttendancePage() {
    const [hasSubjects, setHasSubjects] = useState<boolean | undefined>(undefined);
    
    useEffect(() => {
        try {
            const storedSubjects = localStorage.getItem('teacherSubjects');
            setHasSubjects(!!storedSubjects && storedSubjects.length > 0);
        } catch (error) {
            console.error('Failed to access localStorage:', error);
            setHasSubjects(false);
        }
    }, []);

    if (hasSubjects === undefined) {
        return (
            <div className="flex items-center justify-center h-full">
                <p>Loading...</p>
            </div>
        );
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
                    Select a class and subject to mark attendance for today.
                </p>
            </header>
            <Card>
                <CardHeader>
                    <CardTitle>Class Selection</CardTitle>
                    <CardDescription>
                       Choose the class, section, and subject/period for which you want to take attendance.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <TeacherClassSelector />
                </CardContent>
            </Card>
        </div>
    );
}
