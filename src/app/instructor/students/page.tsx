
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Search, Mail, Link as LinkIcon, ChevronDown, PlusCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const initialStudents = [
  {
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    enrolledOn: '2023-08-15',
    courses: ['Intro to Web Dev', 'Advanced JavaScript'],
    progress: 75,
    avatar: 'https://picsum.photos/seed/student1/100/100',
  },
  {
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    enrolledOn: '2023-09-01',
    courses: ['UX Design Fundamentals'],
    progress: 40,
    avatar: 'https://picsum.photos/seed/student2/100/100',
  },
  {
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    enrolledOn: '2023-09-20',
    courses: ['Intro to Web Dev'],
    progress: 95,
    avatar: 'https://picsum.photos/seed/student3/100/100',
  },
    {
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    enrolledOn: '2023-10-05',
    courses: ['Advanced JavaScript'],
    progress: 20,
    avatar: 'https://picsum.photos/seed/student4/100/100',
  },
];

export default function MyStudentsPage() {
  const [students, setStudents] = useState(initialStudents);
  const [isAddStudentDialogOpen, setAddStudentDialogOpen] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');

  const handleAddStudent = () => {
    if (!newStudentName || !newStudentEmail) {
      alert('Please enter a name and email for the student.');
      return;
    }

    const newStudent = {
      name: newStudentName,
      email: newStudentEmail,
      enrolledOn: new Date().toISOString().split('T')[0],
      courses: [],
      progress: 0,
      avatar: `https://picsum.photos/seed/${newStudentEmail}/100/100`,
    };

    setStudents(prev => [...prev, newStudent]);
    setNewStudentName('');
    setNewStudentEmail('');
    setAddStudentDialogOpen(false);
  };

  const handleViewProfile = (e: React.MouseEvent, studentName: string) => {
    e.stopPropagation();
    alert(`Viewing profile for ${studentName}.`);
  };

  const handleSendMessage = (e: React.MouseEvent, studentName: string) => {
    e.stopPropagation();
    alert(`Opening message dialog for ${studentName}.`);
  };

  const handleCopyLink = (e: React.MouseEvent, studentName: string) => {
    e.stopPropagation();
    alert(`Link copied for ${studentName}'s profile.`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Students</h2>
        <p className="mt-2 text-muted-foreground">
          Manage, communicate with, and track the progress of your students.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>A complete roster of every student enrolled in your courses.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search students by name or email..." className="pl-10" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  Filter Courses <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Filter by Course</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Intro to Web Dev</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Advanced JavaScript</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>UX Design Fundamentals</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Dialog open={isAddStudentDialogOpen} onOpenChange={setAddStudentDialogOpen}>
              <DialogTrigger asChild>
                 <Button className="w-full sm:w-auto">
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Student
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add a New Student</DialogTitle>
                  <DialogDescription>
                    Enter the details for the new student to add them to your directory.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="student-name" className="text-right">Name</Label>
                    <Input id="student-name" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} className="col-span-3" placeholder="e.g., John Doe" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="student-email" className="text-right">Email</Label>
                    <Input id="student-email" type="email" value={newStudentEmail} onChange={(e) => setNewStudentEmail(e.target.value)} className="col-span-3" placeholder="e.g., john.doe@example.com" />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddStudent}>Save Student</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {students.map(student => (
              <AccordionItem value={student.email} key={student.email}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-4 flex-grow">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={student.avatar} alt={student.name} />
                      <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <p className="font-medium">{student.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={student.progress} className="h-2 w-[120px]" />
                        <span className="text-sm font-medium text-muted-foreground">{student.progress}%</span>
                      </div>
                    </div>
                    <div className="flex-wrap gap-1 hidden md:flex">
                        {student.courses.map(course => (
                          <Badge key={course} variant="secondary" className="font-normal">{course}</Badge>
                        ))}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-b-lg bg-muted/50">
                      <div>
                          <p className="text-sm"><strong>Email:</strong> {student.email}</p>
                          <p className="text-sm"><strong>Enrolled On:</strong> {student.enrolledOn}</p>
                          <div className="flex flex-wrap gap-1 mt-2 md:hidden">
                            {student.courses.map(course => (
                              <Badge key={course} variant="secondary" className="font-normal">{course}</Badge>
                            ))}
                          </div>
                      </div>
                      <div className="flex gap-2 mt-4 sm:mt-0">
                        <Button variant="outline" size="sm" onClick={(e) => handleViewProfile(e, student.name)}>View Full Profile</Button>
                        <Button variant="outline" size="icon" className="h-9 w-9" onClick={(e) => handleSendMessage(e, student.name)}><Mail className="h-4 w-4" /></Button>
                        <Button variant="outline" size="icon" className="h-9 w-9" onClick={(e) => handleCopyLink(e, student.name)}><LinkIcon className="h-4 w-4" /></Button>
                      </div>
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
