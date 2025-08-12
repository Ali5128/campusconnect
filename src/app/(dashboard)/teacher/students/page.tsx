'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, Users, Edit, Trash2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const initialStudents = [
  { id: 'S001', name: 'Alice Johnson', grade: '10th', section: 'A', status: 'Enrolled' },
  { id: 'S002', name: 'Bob Williams', grade: '10th', section: 'A', status: 'Enrolled' },
  { id: 'S003', name: 'Charlie Brown', grade: '10th', section: 'A', status: 'Withdrawn' },
];

export default function StudentManagementPage() {
  const [students, setStudents] = useState(initialStudents);

  // In a real app, these functions would interact with an API
  const handleAddStudent = () => {
    // Logic to open a dialog/form to add a new student
    console.log('Add student clicked');
  };

  const handleEditStudent = (id: string) => {
    // Logic to open a dialog/form to edit the student
    console.log(`Edit student ${id}`);
  };

  const handleDeleteStudent = (id: string) => {
    // Logic to delete the student, probably with a confirmation dialog
    setStudents(students.filter((s) => s.id !== id));
    console.log(`Delete student ${id}`);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Users className="h-8 w-8" /> Student Management
        </h1>
        <p className="text-muted-foreground mt-2">
          Add, edit, or remove students from your classes.
        </p>
      </header>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Your Students</CardTitle>
              <CardDescription>
                A list of all students assigned to your classes.
              </CardDescription>
            </div>
            <Button onClick={handleAddStudent}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Student
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Section</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>{student.id}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.grade}</TableCell>
                  <TableCell>{student.section}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        student.status === 'Enrolled' ? 'default' : 'destructive'
                      }
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEditStudent(student.id)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDeleteStudent(student.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
