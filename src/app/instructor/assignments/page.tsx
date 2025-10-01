

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Edit, Users, Eye } from 'lucide-react';
import { assignments, courses } from '@/lib/data';

const getCourseTitle = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.title || 'Unknown Course';
}

export default function AssignmentsPage() {
    
    const getSubmissionStats = (submissions: any[]) => {
        const submitted = submissions.filter(s => s.status === 'submitted' || s.status === 'late').length;
        const graded = submissions.filter(s => s.status === 'graded').length;
        return { submitted, graded, total: submissions.length };
    };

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
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Create New Assignment
                    </Button>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Course</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Submissions</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {assignments.map(assignment => {
                                const stats = getSubmissionStats(assignment.submissions);
                                return (
                                    <TableRow key={assignment.id}>
                                        <TableCell className="font-medium">{assignment.title}</TableCell>
                                        <TableCell><Badge variant="secondary">{getCourseTitle(assignment.courseId)}</Badge></TableCell>
                                        <TableCell>{assignment.dueDate}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <Users className="h-4 w-4 text-muted-foreground" />
                                                <span>{stats.submitted + stats.graded} / {stats.total}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                           <div className="flex justify-end gap-2">
                                             <Button variant="outline" size="sm"><Eye className="mr-2 h-4 w-4" /> View Submissions</Button>
                                             <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                                           </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
