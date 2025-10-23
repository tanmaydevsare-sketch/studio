
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, UserPlus, BookUp, PlusCircle, CheckCircle, AlertCircle, Clock, UserCheck, Ticket as TicketIcon } from 'lucide-react';
import { StudentDirectoryTab } from '@/components/staff-tabs/student-directory-tab';
import { EnrollmentsTab } from '@/components/staff-tabs/enrollments-tab';
import { TicketsTab } from '@/components/staff-tabs/tickets-tab';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

type ViewType = 'directory' | 'enrollments' | 'tickets';

export default function StaffDashboardPage() {
  const [currentView, setCurrentView] = useState<ViewType>('directory');
  const [isAddUserOpen, setIsAddUserOpen] = React.useState(false);
  const [isEnrollStudentOpen, setIsEnrollStudentOpen] = React.useState(false);
  const [isTicketDialogOpen, setTicketDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const handleCreateTicket = () => {
    toast({
      title: 'Ticket Created',
      description: 'Your support ticket has been submitted.',
    });
    setTicketDialogOpen(false);
  };
  
  const handleEnrollStudent = () => {
    toast({
      title: 'Student Enrolled',
      description: 'The student has been successfully enrolled in the course.',
    });
    setIsEnrollStudentOpen(false);
  };

  const handleAddUser = () => {
    toast({
        title: "User Added",
        description: `New user has been added to the directory.`,
    });
    setIsAddUserOpen(false);
  };


  const renderCurrentView = () => {
    switch (currentView) {
      case 'directory':
        return <StudentDirectoryTab />;
      case 'enrollments':
        return <EnrollmentsTab />;
      case 'tickets':
        return <TicketsTab />;
      default:
        return null;
    }
  };
  
  const renderKPIs = () => {
    switch (currentView) {
        case 'directory':
            return (
                 <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">1,250</div></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
                            <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">1,198</div></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Inactive Students</CardTitle>
                            <AlertCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">52</div></CardContent>
                    </Card>
                </div>
            )
        case 'enrollments':
            return (
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
                            <UserCheck className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">2,430</div></CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">New Enrollments (24h)</CardTitle>
                            <UserPlus className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">+12</div></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Unenrollments (24h)</CardTitle>
                            <UserPlus className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">-3</div></CardContent>
                    </Card>
                </div>
            )
        case 'tickets':
            return (
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
                            <TicketIcon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">5</div></CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">High Priority Tickets</CardTitle>
                            <AlertCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">2</div></CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Avg. Resolution Time</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">2.5h</div></CardContent>
                    </Card>
                </div>
            )
        default:
            return null;
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
       <div className="mb-4">
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Staff Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Access your administrative tools from here.
        </p>
      </div>
       
        <Card className="flex-1 flex flex-col">
            <CardHeader className="border-b">
                 <div className="flex justify-between items-center">
                    <Select value={currentView} onValueChange={(value) => setCurrentView(value as ViewType)}>
                        <SelectTrigger className="w-full sm:w-[280px]">
                            <SelectValue placeholder="Select a view..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="directory">Student Directory</SelectItem>
                            <SelectItem value="enrollments">Enrollments</SelectItem>
                            <SelectItem value="tickets">Support Tickets</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2">
                        <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                            <DialogTrigger asChild>
                                <Button>
                                <UserPlus className="mr-2 h-4 w-4" /> Add Student
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                <DialogTitle>Add New Student</DialogTitle>
                                <DialogDescription>Manually create a new student account.</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="new-user-name">Full Name</Label>
                                    <Input id="new-user-name" placeholder="e.g., John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="new-user-email">Email</Label>
                                    <Input id="new-user-email" type="email" placeholder="e.g., john.doe@example.com" />
                                </div>
                                </div>
                                <DialogFooter>
                                <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>Cancel</Button>
                                <Button onClick={handleAddUser}>Add Student</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Dialog open={isEnrollStudentOpen} onOpenChange={setIsEnrollStudentOpen}>
                            <DialogTrigger asChild>
                                <Button>
                                <BookUp className="mr-2 h-4 w-4" /> Enroll Student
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
                        <Dialog open={isTicketDialogOpen} onOpenChange={setTicketDialogOpen}>
                            <DialogTrigger asChild>
                                <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Raise a Ticket
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                <DialogTitle>Create a New Support Ticket</DialogTitle>
                                <DialogDescription>
                                    Describe your issue and a support agent will get back to you.
                                </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="ticket-subject">Subject</Label>
                                    <Input id="ticket-subject" placeholder="e.g., Unable to enroll student" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="ticket-description">Description</Label>
                                    <Textarea id="ticket-description" placeholder="Please provide details about the issue..." />
                                </div>
                                </div>
                                <DialogFooter>
                                <Button variant="outline" onClick={() => setTicketDialogOpen(false)}>Cancel</Button>
                                <Button onClick={handleCreateTicket}>Submit Ticket</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4 overflow-y-auto pt-4">
                {renderKPIs()}
                 <div className="flex-1 flex flex-col overflow-y-hidden">
                    {renderCurrentView()}
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
