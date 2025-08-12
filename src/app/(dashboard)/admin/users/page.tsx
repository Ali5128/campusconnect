
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users, Trash2, Edit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const users = [
    { id: 'T01', name: 'Dr. Evelyn Reed', email: 'evelyn.reed@example.com', role: 'teacher', status: 'Active' },
    { id: 'T02', name: 'Mr. Samuel Greene', email: 'samuel.greene@example.com', role: 'teacher', status: 'Active' },
    { id: 'S001', name: 'Alice Johnson', email: 'alice.j@example.com', role: 'student', status: 'Active' },
    { id: 'S002', name: 'Bob Williams', email: 'bob.w@example.com', role: 'student', status: 'Active' },
    { id: 'P01', name: 'Catherine Johnson', email: 'catherine.j@example.com', role: 'parent', status: 'Active' },
    { id: 'S003', name: 'Charlie Brown', email: 'charlie.b@example.com', role: 'student', status: 'Inactive' },
];

export default function UserManagementPage() {
  return (
    <div className="space-y-6">
        <header>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                <Users className="h-8 w-8" /> User Management
            </h1>
            <p className="text-muted-foreground mt-2">
                View, edit, or remove users from the platform.
            </p>
        </header>
        <Card>
            <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>A list of all users in the system.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.id}</TableCell>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                          <Badge variant="secondary" className="capitalize">{user.role}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                          {user.status}
                        </Badge>
                      </TableCell>
                       <TableCell className="text-right space-x-2">
                           <Button variant="outline" size="icon">
                               <Edit className="h-4 w-4"/>
                           </Button>
                            <Button variant="destructive" size="icon">
                                <Trash2 className="h-4 w-4"/>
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
