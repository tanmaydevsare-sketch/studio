

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
            Create a new assignment or a proctored exam for your students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="assignment" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="assignment">
                <FileText className="mr-2 h-4 w-4" />
                New Assignment
              </TabsTrigger>
              <TabsTrigger value="proctored-exam">
                <Video className="mr-2 h-4 w-4" />
                Live Proctored Exam
              </TabsTrigger>
            </TabsList>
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
