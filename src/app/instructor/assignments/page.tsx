

'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Edit, Users } from 'lucide-react';
import { assignments as initialAssignments, courses, gradebookData } from '@/lib/data';
import type { Assignment, StudentGrade, Submission } from '@/lib/types';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { AssignmentEditor } from '@/components/assignment-editor';
import { produce } from 'immer';
import { format } from 'date-fns';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { GradingDialog } from '@/components/grading-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const getCourseTitle = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.title || 'Unknown Course';
}

const getStudentData = (studentId: string): StudentGrade | undefined => {
    return gradebookData.flatMap(gb => gb.students).find(s => s.id === studentId);
}

export default function AssignmentsPage() {
    const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
    const [gradingSubmission, setGradingSubmission] = useState<{ student: StudentGrade, assignment: Assignment, submission: Submission } | null>(null);

    const handleCreateNew = () => {
        setSelectedAssignment(null);
        setIsEditorOpen(true);
    }
    
    const handleEdit = (assignment: Assignment) => {
        setSelectedAssignment(assignment);
        setIsEditorOpen(true);
    }
    
    const handleSaveAssignment = (assignmentToSave: Assignment) => {
        setAssignments(produce(draft => {
            const index = draft.findIndex(a => a.id === assignmentToSave.id);
            if (index !== -1) {
                draft[index] = assignmentToSave;
            } else {
                draft.unshift(assignmentToSave); // Add to the top of the list
            }
        }));
        setIsEditorOpen(false);
    }

    const getSubmissionStats = (submissions: any[]) => {
        const submittedCount = submissions.filter(s => s.status === 'submitted' || s.status === 'late' || s.status === 'graded').length;
        const gradedCount = submissions.filter(s => s.status === 'graded').length;
        return { submittedCount, gradedCount, total: submissions.length };
    };

    const handleGradeClick = (student: StudentGrade, assignment: Assignment, submission: Submission) => {
        setGradingSubmission({ student, assignment, submission });
    }

    return (
        <div className="space-y-8">
             <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Assignments</h2>
                <p className="mt-2 text-muted-foreground">
                  Create, distribute, and grade student assignments.
                </p>
            </div>
            
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Assignment Manager</CardTitle>
                        <CardDescription>
                          A list of all assignments you've created for your courses.
                        </CardDescription>
                    </div>
                    <Button onClick={handleCreateNew}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Create New Assignment
                    </Button>
                </CardHeader>
                <CardContent>
                     <Accordion type="single" collapsible className="w-full space-y-4">
                        {assignments.map(assignment => {
                            const stats = getSubmissionStats(assignment.submissions);
                            return (
                                <AccordionItem value={assignment.id} key={assignment.id} className="border rounded-lg">
                                    <div className="flex items-center justify-between w-full p-4 data-[state=open]:border-b">
                                        <AccordionTrigger className="p-0 hover:no-underline flex-1">
                                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full text-left gap-4">
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-lg">{assignment.title}</h3>
                                                    <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                                                        <span><Badge variant="secondary">{getCourseTitle(assignment.courseId)}</Badge></span>
                                                        <span>Due: {format(new Date(assignment.dueDate), "MMM d, yyyy 'at' h:mm a")}</span>
                                                        <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {stats.gradedCount} / {stats.submittedCount} Graded</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <div className="flex-shrink-0 ml-4">
                                            <Button variant="outline" size="sm" onClick={() => handleEdit(assignment)}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                                        </div>
                                    </div>
                                    <AccordionContent className="p-0">
                                         <div className="border-t">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>Student</TableHead>
                                                        <TableHead>Status</TableHead>
                                                        <TableHead>Grade</TableHead>
                                                        <TableHead className="text-right">Actions</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {assignment.submissions.map(sub => {
                                                        const student = getStudentData(sub.studentId);
                                                        if (!student) return null;

                                                        return (
                                                            <TableRow key={sub.studentId}>
                                                                <TableCell>
                                                                    <div className="flex items-center gap-3">
                                                                        <Avatar className="h-9 w-9">
                                                                            <AvatarImage src={student.avatar} />
                                                                            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                                                        </Avatar>
                                                                        <span className="font-medium">{student.name}</span>
                                                                    </div>
                                                                </TableCell>
                                                                <TableCell>
                                                                    <Badge variant={sub.status === 'graded' ? 'default' : 'secondary'} className="capitalize">{sub.status}</Badge>
                                                                </TableCell>
                                                                <TableCell>
                                                                    {sub.status === 'graded' ? `${sub.grade}/${assignment.points}` : 'N/A'}
                                                                </TableCell>
                                                                <TableCell className="text-right">
                                                                    <Dialog>
                                                                        <DialogTrigger asChild>
                                                                            <Button variant="outline" disabled={sub.status === 'pending'} onClick={() => handleGradeClick(student, assignment, sub)}>
                                                                                {sub.status === 'graded' ? 'Regrade' : 'Grade'}
                                                                            </Button>
                                                                        </DialogTrigger>
                                                                        {gradingSubmission?.submission === sub && (
                                                                            <GradingDialog 
                                                                                student={student} 
                                                                                assignment={assignment} 
                                                                                submission={sub} 
                                                                            />
                                                                        )}
                                                                    </Dialog>
                                                                </TableCell>
                                                            </TableRow>
                                                        )
                                                    })}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                </CardContent>
            </Card>

            <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
                <DialogContent>
                   <AssignmentEditor 
                        assignment={selectedAssignment}
                        onSave={handleSaveAssignment}
                        onClose={() => setIsEditorOpen(false)}
                   />
                </DialogContent>
            </Dialog>

             <Dialog open={!!gradingSubmission} onOpenChange={(open) => !open && setGradingSubmission(null)}>
                {gradingSubmission && (
                    <GradingDialog 
                        student={gradingSubmission.student} 
                        assignment={gradingSubmission.assignment} 
                        submission={gradingSubmission.submission} 
                    />
                )}
            </Dialog>
        </div>
    );
}
