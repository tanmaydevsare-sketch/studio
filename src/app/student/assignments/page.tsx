

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCheck, Check, AlertTriangle, Edit, Eye, ChevronDown } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { assignments, courses } from '@/lib/data';
import { format, isPast } from 'date-fns';
import type { Assignment, Submission } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const getCourseTitle = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.title || 'Unknown Course';
}

const studentId = 's1'; // Demo student

export default function MyAssignmentsPage() {
    const [viewingFeedback, setViewingFeedback] = React.useState<Submission | null>(null);

    const studentAssignments = assignments.map(assignment => {
        const submission = assignment.submissions.find(s => s.studentId === studentId);
        return {
            ...assignment,
            studentSubmission: submission
        };
    }).filter((a): a is Assignment & { studentSubmission: Submission } => !!a.studentSubmission);
    
    const todo = studentAssignments.filter(a => a.studentSubmission.status === 'pending' && !isPast(new Date(a.dueDate)));
    const pastDue = studentAssignments.filter(a => a.studentSubmission.status === 'pending' && isPast(new Date(a.dueDate)));
    const completed = studentAssignments.filter(a => a.studentSubmission.status === 'graded');

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Assignments</h2>
        <p className="mt-2 text-muted-foreground">
          View and complete your assignments.
        </p>
      </div>

       <Tabs defaultValue="todo" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="todo">
                <Edit className="mr-2 h-4 w-4" />
                To-Do
              </TabsTrigger>
              <TabsTrigger value="past-due">
                 <AlertTriangle className="mr-2 h-4 w-4" />
                 Past Due
              </TabsTrigger>
              <TabsTrigger value="completed">
                <Check className="mr-2 h-4 w-4" />
                Completed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="todo" className="mt-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Assignments</CardTitle>
                        <CardDescription>These assignments are due soon. Plan your time accordingly.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {todo.map((item) => (
                             <div key={item.id} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        <span className="italic">{getCourseTitle(item.courseId)}</span> | Due: <span className="font-medium">{format(new Date(item.dueDate), "MMM d 'at' h:mm a")}</span>
                                    </p>
                                </div>
                                <Button>Start Assignment</Button>
                            </div>
                        ))}
                         {todo.length === 0 && <p className="text-center py-10 text-muted-foreground">No upcoming assignments.</p>}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="past-due" className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Past Due Assignments</CardTitle>
                        <CardDescription>These assignments are past their due date. Late submission policies may apply.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {pastDue.map((item) => (
                             <div key={item.id} className="border border-destructive/50 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        <span className="italic">{getCourseTitle(item.courseId)}</span> | Due: <span className="font-medium text-destructive">{format(new Date(item.dueDate), "MMM d 'at' h:mm a")}</span>
                                    </p>
                                </div>
                                <Button variant="destructive">Submit Late</Button>
                            </div>
                        ))}
                        {pastDue.length === 0 && <p className="text-center py-10 text-muted-foreground">No past due assignments.</p>}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="completed" className="mt-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Completed Assignments</CardTitle>
                        <CardDescription>Review your submissions and the feedback you've received.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            {completed.map((item) => (
                                <AccordionItem value={item.id} key={item.id} className="border rounded-lg">
                                    <div className="flex items-center w-full p-4 font-medium text-left">
                                        <div className="flex-1 grid grid-cols-1 items-center gap-4">
                                            <div className="flex justify-between items-center">
                                                 <div>
                                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                                    <p className="text-sm text-muted-foreground">
                                                        <span className="italic">{getCourseTitle(item.courseId)}</span> | Submitted: {item.studentSubmission?.submittedAt ? format(new Date(item.studentSubmission.submittedAt), "MMM d, yyyy") : 'N/A'}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="text-right">
                                                        <p className="text-xs text-muted-foreground">Grade</p>
                                                        <p className="text-xl font-bold">{item.studentSubmission?.grade}/{item.points}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180" disabled={!item.studentSubmission.feedback}>
                                            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                                        </AccordionTrigger>
                                    </div>
                                    <AccordionContent>
                                        <div className="p-4 bg-muted/20 rounded-b-lg mx-4 mb-4">
                                            <h4 className="font-semibold mb-2">Instructor Feedback</h4>
                                            <div className="prose dark:prose-invert max-w-none text-sm">
                                                <p>{item.studentSubmission.feedback}</p>
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        {completed.length === 0 && <p className="text-center py-10 text-muted-foreground">No completed assignments yet.</p>}
                    </CardContent>
                </Card>
            </TabsContent>
       </Tabs>
    </div>
  );
}
