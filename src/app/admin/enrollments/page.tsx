
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserCheck, Search, PlusCircle, Trash2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';

const enrollments = [
    { studentName: 'Alice Johnson', studentEmail: 'alice.j@institution.com', studentAvatar: 'https://picsum.photos/seed/user3/100/100', courseName: 'Introduction to Web Development', enrollmentDate: '2023-08-15', progress: 90, grade: 'A-' },
    { studentName: 'Bob Williams', studentEmail: 'bob.w@institution.com', studentAvatar: 'https://picsum.photos/seed/user4/100/100', courseName: 'Introduction to Web Development', enrollmentDate: '2023-09-01', progress: 75, grade: 'B' },
    { studentName: 'Alice Johnson', studentEmail: 'alice.j@institution.com', studentAvatar: 'https://picsum.photos/seed/user3/100/100', courseName: 'Advanced JavaScript', enrollmentDate: '2023-10-05', progress: 60, grade: 'B+' },
];

export default function EnrollmentsPage() {
  const [isEnrollStudentOpen, setIsEnrollStudentOpen] = React.useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Enrollments</h2>
        <p className="mt-2 text-muted-foreground">
          Manage user enrollments in courses.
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
                  <CardDescription>View and manage all student enrollments.</CardDescription>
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
                                            <SelectItem value="alice">Alice Johnson</SelectItem>
                                            <SelectItem value="bob">Bob Williams</SelectItem>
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
                                <Button onClick={() => setIsEnrollStudentOpen(false)}>Enroll</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full space-y-2">
            {enrollments.map((enrollment, index) => (
                <AccordionItem value={`enrollment-${index}`} key={index} className="border rounded-lg hover:bg-accent/50 data-[state=open]:bg-accent/50">
                    <div className="flex items-center w-full p-4 font-medium text-left">
                        <div className="flex-1 grid grid-cols-3 items-center gap-4 cursor-pointer">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={enrollment.studentAvatar} />
                                    <AvatarFallback>{enrollment.studentName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium">{enrollment.studentName}</span>
                            </div>
                            <div>{enrollment.courseName}</div>
                            <div>{enrollment.enrollmentDate}</div>
                        </div>
                        <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                        </AccordionTrigger>
                    </div>
                    <AccordionContent>
                        <div className="p-4 bg-muted/20 rounded-b-lg ml-12 border-l-2 border-primary/20 flex justify-between items-center">
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                                <div>
                                    <p className="font-semibold">Student Email</p>
                                    <p className="text-muted-foreground">{enrollment.studentEmail}</p>
                                </div>
                                 <div>
                                    <p className="font-semibold">Current Grade</p>
                                    <p className="text-muted-foreground">{enrollment.grade}</p>
                                </div>
                                <div className="col-span-2">
                                    <p className="font-semibold mb-1">Course Progress</p>
                                    <div className="flex items-center gap-2">
                                        <Progress value={enrollment.progress} className="w-48 h-2" />
                                        <span>{enrollment.progress}%</span>
                                    </div>
                                </div>
                            </div>
                            <Button variant="destructive" size="sm">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Unenroll Student
                            </Button>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
