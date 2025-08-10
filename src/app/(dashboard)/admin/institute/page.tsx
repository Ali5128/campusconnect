'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, Upload, Building } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState, useEffect, ChangeEvent } from 'react';
import Image from 'next/image';

const teachers = [
  { id: 'T01', name: 'Dr. Evelyn Reed', subject: 'Physics', status: 'Active' },
  { id: 'T02', name: 'Mr. Samuel Greene', subject: 'Mathematics', status: 'Active' },
  { id: 'T03', name: 'Ms. Clara Oswald', subject: 'History', status: 'On Leave' },
];

const students = [
  { id: 'S001', name: 'Alice Johnson', grade: '10th', status: 'Enrolled' },
  { id: 'S002', name: 'Bob Williams', grade: '11th', status: 'Enrolled' },
  { id: 'S003', name: 'Charlie Brown', grade: '10th', status: 'Withdrawn' },
];

const courses = [
  { id: 'C101', name: 'Quantum Mechanics', teacher: 'Dr. Evelyn Reed', students: 120 },
  { id: 'C102', name: 'Calculus II', teacher: 'Mr. Samuel Greene', students: 150 },
  { id: 'C103', name: 'World War II', teacher: 'Ms. Clara Oswald', students: 80 },
];

export default function InstituteManagementPage() {
    const [instituteName, setInstituteName] = useState('');
    const [institutePhoto, setInstitutePhoto] = useState('');
    const [photoPreview, setPhotoPreview] = useState('');

    useEffect(() => {
        try {
            const name = localStorage.getItem('instituteName');
            const photo = localStorage.getItem('institutePhoto');
            if (name) setInstituteName(name);
            if (photo) {
                setInstitutePhoto(photo);
                setPhotoPreview(photo);
            }
        } catch (error) {
            console.error('Failed to access localStorage:', error);
        }
    }, []);

    const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const dataUrl = reader.result as string;
                setPhotoPreview(dataUrl);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        try {
            localStorage.setItem('instituteName', instituteName);
            localStorage.setItem('institutePhoto', photoPreview);
            alert('Institute details saved!');
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
            alert('Failed to save details.');
        }
    };

  return (
    <div className="space-y-6">
       <Tabs defaultValue="institute_details" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="institute_details">
            <Building className="mr-2 h-4 w-4" /> Institute Details
          </TabsTrigger>
          <TabsTrigger value="teachers">Teachers</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
        </TabsList>
        <TabsContent value="institute_details">
             <Card>
                <CardHeader>
                    <CardTitle>Institute Details</CardTitle>
                    <CardDescription>Update your institute's name and photo here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="institute-name">Institute Name</Label>
                        <Input id="institute-name" placeholder="e.g., Northwood High" value={instituteName} onChange={(e) => setInstituteName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="institute-photo">Institute Photo</Label>
                        <div className="flex items-center gap-4">
                            {photoPreview ? (
                                <Image src={photoPreview} alt="Institute Preview" width={80} height={80} className="rounded-md object-cover" />
                            ) : (
                                <div className="w-20 h-20 rounded-md bg-muted flex items-center justify-center">
                                    <Building className="w-10 h-10 text-muted-foreground" />
                                </div>
                            )}
                            <Button asChild variant="outline">
                                <label htmlFor="photo-upload" className="cursor-pointer">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload Photo
                                    <input id="photo-upload" type="file" className="sr-only" accept="image/*" onChange={handlePhotoUpload} />
                                </label>
                            </Button>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSave}>Save Changes</Button>
                </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="teachers">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>{teacher.id}</TableCell>
                  <TableCell className="font-medium">{teacher.name}</TableCell>
                  <TableCell>{teacher.subject}</TableCell>
                  <TableCell>
                    <Badge variant={teacher.status === 'Active' ? 'default' : 'secondary'}>
                      {teacher.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="students">
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>{student.id}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.grade}</TableCell>
                  <TableCell>
                    <Badge variant={student.status === 'Enrolled' ? 'default' : 'destructive'}>
                      {student.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="courses">
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Course Name</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead>Enrolled Students</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>{course.id}</TableCell>
                  <TableCell className="font-medium">{course.name}</TableCell>
                  <TableCell>{course.teacher}</TableCell>
                  <TableCell>{course.students}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>
    </div>
  );
}
