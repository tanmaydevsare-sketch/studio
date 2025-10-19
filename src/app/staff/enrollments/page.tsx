
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserCheck, Search, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

const initialEnrollments = [
    { studentName: 'Alice Johnson', studentEmail: 'alice.j@institution.com', courseName: 'Introduction to Web Development', enrollmentDate: '2023-08-15' },
    { studentName: 'Bob Williams', studentEmail: 'bob.w@institution.com', courseName: 'Introduction to Web Development', enrollmentDate: '2023-09-01' },
    { studentName: 'Alice Johnson', studentEmail: 'alice.j@institution.com', courseName: 'Advanced JavaScript', enrollmentDate: '2023-10-05' },
];

export default function EnrollmentsPage() {
  const [isEnrollStudentOpen, setIsEnrollStudentOpen] = React.useState(false);
  const [enrollments, setEnrollments] = React.useState(initialEnrollments);
  const { toast } = useToast();

  const handleEnrollStudent = () => {
    // In a real app, you'd get form data from state.
    // This is a simulation.
    toast({
      title: 'Student Enrolled',
      description: 'The student has been successfully enrolled in the course.',
    });
    setIsEnrollStudentOpen(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Enrollments</h2>
        <p className="mt-2 text-muted-foreground">
          Process and manage student enrollments in courses.
        </p>
      </div>
      <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="h-6 w-6" />
                    Course Enrollments
                  </CardTitle>
                  <CardDescription>Manually enroll students in courses.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative flex-1 md:grow-0">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search by student or course..."
                        className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                      />
                    </div>
                     <Dialog open={isEnrollStudentOpen} onOpenChange={setIsEnrollStudentOpen}>
                        <DialogTrigger asChild>
                            <Button>
                              <PlusCircle className="mr-2 h-4 w-4" /> Enroll Student
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Enroll Student in a Course</DialogTitle>
                                <DialogDescription>
                                    Select a student and the course you want to enroll them in.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="student-select">Student</Label>
                                    <Select>
                                        <SelectTrigger id="student-select">
                                            <SelectValue placeholder="Select a student..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="alice">Alice Johnson (alice.j@institution.com)</SelectItem>
                                            <SelectItem value="bob">Bob Williams (bob.w@institution.com)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="course-select">Course</Label>
                                    <Select>
                                        <SelectTrigger id="course-select">
                                            <SelectValue placeholder="Select a course..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="web-dev">Introduction to Web Development</SelectItem>
                                            <SelectItem value="js">Advanced JavaScript</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                             <DialogFooter>
                                <Button variant="outline" onClick={() => setIsEnrollStudentOpen(false)}>Cancel</Button>
                                <Button onClick={handleEnrollStudent}>Enroll</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Enrollment Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                {enrollments.map((enrollment, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium">{enrollment.studentName}</TableCell>
                        <TableCell>{enrollment.courseName}</TableCell>
                        <TableCell>{enrollment.enrollmentDate}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="destructive" size="sm">
                                Unenroll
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
