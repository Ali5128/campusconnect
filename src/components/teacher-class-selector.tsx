
'use client';

import { TakeAttendance } from '@/components/take-attendance';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useState } from 'react';
import { BookUser } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data to simulate what an admin would assign to a teacher
const assignedClasses = [
    { class: '10th', section: 'A', subject: 'Physics' },
    { class: '10th', section: 'B', subject: 'Physics' },
    { class: '11th', section: 'A', subject: 'Quantum Mechanics' },
];

export function TeacherClassSelector() {
    const { toast } = useToast();
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [isClassSelected, setIsClassSelected] = useState(false);
    
    // Filter options based on selections
    const sectionsForClass = [...new Set(assignedClasses.filter(c => c.class === selectedClass).map(c => c.section))];
    const subjectsForClassSection = assignedClasses.filter(c => c.class === selectedClass && c.section === selectedSection).map(c => c.subject);

    const handleFetchStudents = () => {
        if (!selectedClass || !selectedSection || !selectedSubject) {
            toast({
                title: 'All fields are required',
                description: 'Please select a class, section, and subject.',
                variant: 'destructive'
            });
            return;
        }
        setIsClassSelected(true);
    };

    if (isClassSelected) {
        return <TakeAttendance className={selectedClass} section={selectedSection} subject={selectedSubject} />;
    }

    return (
        <Card className="border-none shadow-none">
            <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-4 items-end gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="class-select">Class</Label>
                        <Select value={selectedClass} onValueChange={c => { setSelectedClass(c); setSelectedSection(''); setSelectedSubject(''); }}>
                            <SelectTrigger id="class-select">
                                <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                            <SelectContent>
                                {[...new Set(assignedClasses.map(c => c.class))].map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="section-select">Section</Label>
                        <Select value={selectedSection} onValueChange={s => { setSelectedSection(s); setSelectedSubject(''); }} disabled={!selectedClass}>
                            <SelectTrigger id="section-select">
                                <SelectValue placeholder="Select Section" />
                            </SelectTrigger>
                            <SelectContent>
                                {sectionsForClass.map(s => (
                                     <SelectItem key={s} value={s}>{s}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subject-select">Subject / Period</Label>
                        <Select value={selectedSubject} onValueChange={setSelectedSubject} disabled={!selectedSection}>
                            <SelectTrigger id="subject-select">
                                <SelectValue placeholder="Select Subject" />
                            </SelectTrigger>
                            <SelectContent>
                               {subjectsForClassSection.map(sub => (
                                   <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                               ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <Button onClick={handleFetchStudents} disabled={!selectedSubject}>
                        <BookUser className="mr-2 h-4 w-4"/>
                        Take Attendance
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
