

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Search, Mail, Link as LinkIcon, ChevronDown, PlusCircle, Copy } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/components/ui/use-toast';

const initialStudents = [
  {
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    enrolledOn: '2023-08-15',
    courses: [
        { name: 'Intro to Web Dev', progress: 90 },
        { name: 'Advanced JavaScript', progress: 60 }
    ],
    avatar: 'https://picsum.photos/seed/student1/100/100',
  },
  {
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    enrolledOn: '2023-09-01',
    courses: [
        { name: 'UX Design Fundamentals', progress: 40 }
    ],
    avatar: 'https://picsum.photos/seed/student2/100/100',
  },
  {
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    enrolledOn: '2023-09-20',
    courses: [
        { name: 'Intro to Web Dev', progress: 95 }
    ],
    avatar: 'https://picsum.photos/seed/student3/100/100',
  },
    {
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    enrolledOn: '2023-10-05',
    courses: [
        { name: 'Advanced JavaScript', progress: 20 }
    ],
    avatar: 'https://picsum.photos/seed/student4/100/100',
  },
];

export default function MyStudentsPage() {
  const [students, setStudents] = useState(initialStudents);
  const [isAddStudentDialogOpen, setAddStudentDialogOpen] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const { toast } = useToast();

  const handleAddStudent = () => {
    if (!newStudentName || !newStudentEmail) {
      toast({
          variant: 'destructive',
          title: 'Missing fields',
          description: 'Please enter a name and email for the student.',
      });
      return;
    }

    const newStudent = {
      name: newStudentName,
      email: newStudentEmail,
      enrolledOn: new Date().toISOString().split('T')[0],
      courses: [],
      avatar: `https://picsum.photos/seed/${newStudentEmail}/100/100`,
    };

    setStudents(prev => [...prev, newStudent]);
    setNewStudentName('');
    setNewStudentEmail('');
    setAddStudentDialogOpen(false);
    toast({
        title: 'Student Added',
        description: `${newStudent.name} has been added to your directory.`
    })
  };
  
  const handleCopyInviteLink = () => {
      const inviteLink = `${window.location.origin}/signup?instructor=jane-doe`;
      navigator.clipboard.writeText(inviteLink).then(() => {
          toast({
              title: "Invite Link Copied!",
              description: "Share this link with your students to enroll."
          });
      }).catch(err => {
          console.error("Failed to copy invite link: ", err);
          toast({
              variant: 'destructive',
              title: "Copy Failed",
              description: "Could not copy the link to your clipboard."
          });
      });
  }

  const handleViewProfile = (studentName: string) => {
    alert(`Navigating to profile for ${studentName}.`);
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
            <div className="flex items-center gap-2">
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
                <Button variant="secondary" onClick={handleCopyInviteLink} className="w-full sm:w-auto">
                  <Copy className="mr-2 h-4 w-4" /> Copy Invite Link
                </Button>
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
          </div>

          <Accordion type="single" collapsible className="w-full space-y-2">
            {students.map(student => (
              <AccordionItem value={student.email} key={student.email} className="border rounded-lg hover:bg-accent/50">
                 <div className="flex items-center w-full p-2 pr-4 font-medium text-left">
                  <AccordionTrigger className="flex-1 p-0 hover:no-underline [&[data-state=open]>svg]:hidden">
                    <div className="flex-1 grid grid-cols-1 items-center gap-4 cursor-pointer">
                        <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={student.avatar} alt={student.name} />
                            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <span onClick={(e) => { e.stopPropagation(); handleViewProfile(student.name); }} className="font-medium hover:underline cursor-pointer">{student.name}</span>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                        </div>
                    </div>
                    </AccordionTrigger>
                    <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                        <Button variant="outline" size="icon" className="h-9 w-9" onClick={(e) => handleSendMessage(e, student.name)}><Mail className="h-4 w-4" /></Button>
                        <Button variant="outline" size="icon" className="h-9 w-9" onClick={(e) => handleCopyLink(e, student.name)}><LinkIcon className="h-4 w-4" /></Button>
                        <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                        </AccordionTrigger>
                    </div>
                </div>
                <AccordionContent>
                  <div className="p-4 bg-muted/20 rounded-b-lg space-y-4 ml-12 border-l-2 border-primary/20">
                    <h4 className="font-semibold">Course Progress</h4>
                    {student.courses.length > 0 ? student.courses.map(course => (
                        <div key={course.name}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium">{course.name}</span>
                                <span className="text-sm text-muted-foreground">{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                        </div>
                    )) : (
                        <p className="text-sm text-muted-foreground">Not enrolled in any courses yet.</p>
                    )}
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

