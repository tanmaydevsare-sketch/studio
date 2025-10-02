

'use client';

import React from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import type { StudentGrade, Submission, Assignment } from '@/lib/types';
import { format, formatDistanceToNow } from 'date-fns';

interface GradingDialogProps {
  student: StudentGrade;
  assignment: Assignment;
  submission: Submission;
  onOpenChange: (open: boolean) => void;
}

export function GradingDialog({ student, assignment, submission, onOpenChange }: GradingDialogProps) {
    const { toast } = useToast();
    const [grade, setGrade] = React.useState(submission.grade?.toString() || '');
    const [feedback, setFeedback] = React.useState(submission.feedback || '');

    const handleSubmitGrade = () => {
        if (grade === '') {
            toast({ variant: 'destructive', title: 'Please enter a grade.' });
            return;
        }
        // In a real app, you would save this to a database
        console.log({
            submissionId: submission.studentId, // This is not right, but for demo purposes
            grade,
            feedback
        });
        toast({ title: "Grade Submitted!", description: `${student.name}'s grade for "${assignment.title}" has been saved.` });
        onOpenChange(false);
    };

    const submittedAt = submission.submittedAt ? new Date(submission.submittedAt) : null;

    return (
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
            <DialogHeader>
                <DialogTitle>Grade Submission: {assignment.title}</DialogTitle>
                <DialogDescription>
                    Reviewing submission from {student.name}.
                    {submittedAt && (
                        <span className="block text-xs mt-1">Submitted {format(submittedAt, "MMM d, yyyy 'at' h:mm a")} ({formatDistanceToNow(submittedAt, { addSuffix: true })})</span>
                    )}
                </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow min-h-0">
                <div className="md:col-span-2 border rounded-lg flex items-center justify-center flex-col p-4 bg-muted/20">
                     <p className="text-muted-foreground">Student's submission content would be displayed here.</p>
                     <p className="text-sm text-muted-foreground mt-2">(e.g., uploaded file, text entry, etc.)</p>
                </div>
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Grading</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="grade-input">Grade (out of {assignment.points})</Label>
                                <Input id="grade-input" type="number" placeholder={`e.g., ${Math.round(assignment.points * 0.95)}`} value={grade} onChange={e => setGrade(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="feedback-input">Feedback</Label>
                                <Textarea id="feedback-input" placeholder="Provide constructive feedback..." className="min-h-[150px]" value={feedback} onChange={e => setFeedback(e.target.value)} />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
             <DialogFooter>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                 <Button className="w-full sm:w-auto" onClick={handleSubmitGrade}>
                    <Check className="mr-2 h-4 w-4" />
                    Submit Grade & Feedback
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
