

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCheck, CircleDotDashed } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog } from '@/components/ui/dialog';
import { gradebookData, type Gradebook, type StudentGrade, assignments } from '@/lib/data';
import type { Assignment, Submission } from '@/lib/types';
import { GradingDialog } from '@/components/grading-dialog';
import { useToast } from '@/components/ui/use-toast';
import { GradebookTabContent } from '@/components/gradebook-tab-content';


export default function GradingPage() {
    const { toast } = useToast();
    const [isGradingDialogOpen, setGradingDialogOpen] = React.useState(false);
    const [selectedSubmission, setSelectedSubmission] = React.useState<{ student: StudentGrade, assignment: Assignment, submission: Submission } | null>(null);

    const getStudentData = (studentId: string): StudentGrade | undefined => {
        return gradebookData.flatMap(g => g.students).find(s => s.id === studentId);
    }
    
    const submissionsToGrade = assignments.flatMap(assignment => 
        assignment.submissions
            .filter(sub => sub.status === 'submitted' || sub.status === 'late')
            .map(sub => {
                const student = getStudentData(sub.studentId);
                return student ? { assignment, submission: sub, student } : null;
            })
    ).filter(Boolean);


    const handleGradeClick = (data: { student: StudentGrade, assignment: Assignment, submission: Submission }) => {
        setSelectedSubmission(data);
        setGradingDialogOpen(true);
    }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading</h2>
          <p className="mt-2 text-muted-foreground">
            A unified hub for all grading tasks.
          </p>
        </div>
      </div>

      <Tabs defaultValue="queue" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="queue">
            <BookCheck className="mr-2 h-4 w-4" />
            Submission Queue
          </TabsTrigger>
          <TabsTrigger value="gradebook">
            <CircleDotDashed className="mr-2 h-4 w-4" />
            Gradebook
          </TabsTrigger>
        </TabsList>
        <TabsContent value="queue" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Submission Queue</CardTitle>
              <CardDescription>
                A centralized list of all pending student submissions that require manual grading.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {submissionsToGrade.map((item, i) => {
                  if (!item) return null;
                  const { student, assignment, submission } = item;
                  return (
                    <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">{assignment.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">{student.name}</span> in <span className="italic">{gradebookData.find(g => g.courseId === assignment.courseId)?.courseName}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">Submitted: {submission.submittedAt ? new Date(submission.submittedAt).toLocaleString() : 'N/A'}</p>
                      </div>
                       <Button onClick={() => handleGradeClick({ student, assignment, submission })}>
                        Grade Now
                      </Button>
                    </div>
                  );
                })}
                {submissionsToGrade.length === 0 && (
                    <p className="text-center py-10 text-muted-foreground">No submissions to grade.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="gradebook" className="mt-6">
          <GradebookTabContent />
        </TabsContent>
      </Tabs>
      
      <Dialog open={isGradingDialogOpen} onOpenChange={setGradingDialogOpen}>
        {selectedSubmission && (
          <GradingDialog 
            student={selectedSubmission.student} 
            assignment={selectedSubmission.assignment} 
            submission={selectedSubmission.submission}
            onOpenChange={setGradingDialogOpen}
          />
        )}
      </Dialog>
    </div>
  );
}
