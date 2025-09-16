

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, FileUp, Edit, HelpCircle, FileText, Video, FileCheck } from 'lucide-react';
import { ProctoredExamCreator } from '@/components/proctored-exam-creator';

export default function AssessmentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Examinations</h2>
        <p className="mt-2 text-muted-foreground">
          Create, manage, and grade formal examinations for your courses.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="h-6 w-6" />
            Examination Builder
          </CardTitle>
          <CardDescription>
            Create a new quiz, assignment, or a proctored exam for your students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="quiz" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="quiz">
                <HelpCircle className="mr-2 h-4 w-4" />
                New Quiz
              </TabsTrigger>
              <TabsTrigger value="assignment">
                <FileText className="mr-2 h-4 w-4" />
                New Assignment
              </TabsTrigger>
              <TabsTrigger value="proctored-exam">
                <Video className="mr-2 h-4 w-4" />
                Live Proctored Exam
              </TabsTrigger>
            </TabsList>
            <TabsContent value="quiz" className="mt-6">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="quiz-title">Quiz Title</Label>
                  <Input id="quiz-title" placeholder="e.g., Module 1 Knowledge Check" />
                </div>
                <div>
                  <Label htmlFor="quiz-instructions">Instructions</Label>
                  <Textarea id="quiz-instructions" placeholder="Provide clear instructions for this quiz..." />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="quiz-due-date">Due Date</Label>
                        <Input id="quiz-due-date" type="date" />
                    </div>
                    <div>
                        <Label htmlFor="quiz-time-limit">Time Limit (minutes)</Label>
                        <Input id="quiz-time-limit" type="number" placeholder="e.g., 60" />
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="auto-grade" defaultChecked />
                    <Label htmlFor="auto-grade">Enable Automatic Grading</Label>
                </div>
                 <div className="border-t pt-6">
                     <h4 className="font-semibold mb-4">Questions</h4>
                     <Card className="bg-muted/50 p-4">
                         <p className="text-sm text-muted-foreground text-center">Your question editor for adding multiple-choice questions, defining answers, and setting point values would appear here.</p>
                     </Card>
                     <Button variant="outline" className="mt-4"><PlusCircle className="mr-2 h-4 w-4" /> Add Question</Button>
                 </div>
                <Button size="lg">Save Quiz</Button>
              </div>
            </TabsContent>
            <TabsContent value="assignment" className="mt-6">
               <div className="space-y-6">
                <div>
                  <Label htmlFor="assignment-title">Assignment Title</Label>
                  <Input id="assignment-title" placeholder="e.g., Final Project Submission" />
                </div>
                <div>
                  <Label htmlFor="assignment-instructions">Instructions</Label>
                  <Textarea id="assignment-instructions" placeholder="Provide detailed instructions and requirements for this assignment..." />
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="assignment-due-date">Due Date</Label>
                        <Input id="assignment-due-date" type="date" />
                    </div>
                    <div>
                        <Label htmlFor="assignment-points">Points</Label>
                        <Input id="assignment-points" type="number" placeholder="e.g., 100" />
                    </div>
                </div>
                <Card className="border-dashed">
                    <CardContent className="p-6 text-center">
                        <FileUp className="h-8 w-8 mx-auto text-muted-foreground mb-2"/>
                        <p className="text-muted-foreground">Configure file upload requirements here.</p>
                         <Button variant="secondary" className="mt-4">Upload settings</Button>
                    </CardContent>
                </Card>
                <Button size="lg">Save Assignment</Button>
              </div>
            </TabsContent>
             <TabsContent value="proctored-exam" className="mt-6">
              <ProctoredExamCreator />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
