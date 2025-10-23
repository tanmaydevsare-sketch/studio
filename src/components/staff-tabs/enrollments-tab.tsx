
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserCheck, Search, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

const initialEnrollments = [
    { studentName: 'Alice Johnson', studentEmail: 'alice.j@institution.com', courseName: 'Introduction to Web Development', enrollmentDate: '2023-08-15' },
    { studentName: 'Bob Williams', studentEmail: 'bob.w@institution.com', courseName: 'Introduction to Web Development', enrollmentDate: '2023-09-01' },
    { studentName: 'Charlie Brown', studentEmail: 'charlie.b@institution.com', courseName: 'Advanced JavaScript', enrollmentDate: '2023-10-05' },
    { studentName: 'Diana Prince', studentEmail: 'diana.p@institution.com', courseName: 'UX Design Fundamentals', enrollmentDate: '2023-10-10' },
    { studentName: 'Ethan Hunt', studentEmail: 'ethan.h@institution.com', courseName: 'Introduction to Web Development', enrollmentDate: '2023-10-12' },
    { studentName: 'Fiona Glenanne', studentEmail: 'fiona.g@institution.com', courseName: 'Advanced JavaScript', enrollmentDate: '2023-10-15' },
    { studentName: 'George Costanza', studentEmail: 'george.c@institution.com', courseName: 'UX Design Fundamentals', enrollmentDate: '2023-10-20' },
    { studentName: 'Hannah Montana', studentEmail: 'hannah.m@institution.com', courseName: 'Introduction to Web Development', enrollmentDate: '2023-10-22' },
    { studentName: 'Indiana Jones', studentEmail: 'indy.j@institution.com', courseName: 'Advanced JavaScript', enrollmentDate: '2023-11-01' },
    { studentName: 'Jack Sparrow', studentEmail: 'jack.s@institution.com', courseName: 'UX Design Fundamentals', enrollmentDate: '2023-11-05' },
];

export function EnrollmentsTab() {
  const [isEnrollStudentOpen, setIsEnrollStudentOpen] = React.useState(false);
  const [enrollments, setEnrollments] = React.useState(initialEnrollments);
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;
  const { toast } = useToast();

  const handleEnrollStudent = () => {
    toast({
      title: 'Student Enrolled',
      description: 'The student has been successfully enrolled in the course.',
    });
    setIsEnrollStudentOpen(false);
  };
  
  const totalPages = Math.ceil(enrollments.length / itemsPerPage);
  const paginatedEnrollments = enrollments.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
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
            {paginatedEnrollments.map((enrollment, index) => (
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
         <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.max(1, p - 1)); }} disabled={currentPage === 1}/>
            </PaginationItem>
             {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <PaginationItem key={page}>
                    <PaginationLink href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(page); }} isActive={currentPage === page}>
                        {page}
                    </PaginationLink>
                </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.min(totalPages, p + 1)); }} disabled={currentPage === totalPages}/>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardContent>
    </Card>
  );
}
