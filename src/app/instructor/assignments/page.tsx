

'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Edit, Users, Eye } from 'lucide-react';
import { assignments as initialAssignments, courses } from '@/lib/data';
import type { Assignment } from '@/lib/types';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { AssignmentEditor } from '@/components/assignment-editor';
import { SubmissionViewer } from '@/components/submission-viewer';
import { produce } from 'immer';
import { format } from 'date-fns';

const getCourseTitle = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.title || 'Unknown Course';
}

export default function AssignmentsPage() {
    const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [isViewerOpen, setIsViewerOpen] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

    const handleCreateNew = () => {
        setSelectedAssignment(null);
        setIsEditorOpen(true);
    }
    
    const handleEdit = (assignment: Assignment) => {
        setSelectedAssignment(assignment);
        setIsEditorOpen(true);
    }
    
    const handleViewSubmissions = (assignment: Assignment) => {
        setSelectedAssignment(assignment);
        setIsViewerOpen(true);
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
                                        <TableCell>{format(new Date(assignment.dueDate), "MMM d, yyyy 'at' h:mm a")}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <Users className="h-4 w-4 text-muted-foreground" />
                                                <span>{stats.gradedCount} / {stats.submittedCount} Graded</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                           <div className="flex justify-end gap-2">
                                             <Button variant="outline" size="icon" onClick={() => handleViewSubmissions(assignment)}><Eye className="h-4 w-4" /></Button>
                                             <Button variant="outline" size="icon" onClick={() => handleEdit(assignment)}><Edit className="h-4 w-4" /></Button>
                                           </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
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

            <Dialog open={isViewerOpen} onOpenChange={setIsViewerOpen}>
                 <DialogContent className="max-w-2xl">
                   {selectedAssignment && <SubmissionViewer assignment={selectedAssignment} />}
                </DialogContent>
            </Dialog>

        </div>
    );
}
