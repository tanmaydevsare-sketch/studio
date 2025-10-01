

'use client';

import React from 'react';
import type { Assignment, StudentGrade } from '@/lib/types';
import { DialogHeader, DialogTitle, DialogDescription, Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { gradebookData } from '@/lib/data';
import { GradingDialog } from './grading-dialog';

interface SubmissionViewerProps {
    assignment: Assignment;
}

const getStudentData = (studentId: string): StudentGrade | undefined => {
    return gradebookData.flatMap(gb => gb.students).find(s => s.id === studentId);
}

export function SubmissionViewer({ assignment }: SubmissionViewerProps) {
    
    return (
        <>
            <DialogHeader>
                <DialogTitle>Submissions: {assignment.title}</DialogTitle>
                <DialogDescription>
                    Review and grade submissions for this assignment.
                </DialogDescription>
            </DialogHeader>
             <ScrollArea className="h-[60vh]">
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
                                                 <Button variant="outline" disabled={sub.status === 'pending'}>
                                                    {sub.status === 'graded' ? 'Regrade' : 'Grade'}
                                                 </Button>
                                            </DialogTrigger>
                                            <GradingDialog student={student} assignment={assignment} submission={sub} />
                                        </Dialog>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </ScrollArea>
        </>
    )
}
