
'use client';

import React from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import type { StudentGrade } from '@/lib/types';

interface GradingDialogProps {
  student: Partial<StudentGrade> & { name: string };
  assignment: { name: string };
}

export function GradingDialog({ student, assignment }: GradingDialogProps) {
    const { toast } = useToast();
    const [grade, setGrade] = React.useState('');
    const [feedback, setFeedback] = React.useState('');

    const handleSubmitGrade = () => {
        if (!grade) {
            toast({ variant: 'destructive', title: 'Please enter a grade.' });
            return;
        }
        toast({ title: "Grade Submitted!", description: `${student.name}'s grade for "${assignment.name}" has been saved.` });
    };

    return (
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
            <DialogHeader>
                <DialogTitle>Grade Submission</DialogTitle>
                <DialogDescription>
                    Reviewing "{assignment.name}" for {student.name}.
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
                                <Label htmlFor="grade-input">Grade (%)</Label>
                                <Input id="grade-input" type="number" placeholder="e.g., 95" value={grade} onChange={e => setGrade(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="feedback-input">Feedback</Label>
                                <Textarea id="feedback-input" placeholder="Provide constructive feedback..." className="min-h-[150px]" value={feedback} onChange={e => setFeedback(e.target.value)} />
                            </div>
                            <Button className="w-full" onClick={handleSubmitGrade}>
                                <Check className="mr-2 h-4 w-4" />
                                Submit Grade & Feedback
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DialogContent>
    );
};
