

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, FileUp, Edit, HelpCircle, FileText, Video, FileCheck } from 'lucide-react';
import { ProctoredExamCreator } from '@/components/proctored-exam-creator';
import { AssessmentEditor } from '@/components/assessment-editor';
import { useState } from 'react';
import type { Assessment } from '@/lib/types';

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState<Assessment[]>([]);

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
            Create a new standard exam or a live proctored exam for your students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="standard-exam" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="standard-exam">
                <FileText className="mr-2 h-4 w-4" />
                New Standard Exam
              </TabsTrigger>
              <TabsTrigger value="proctored-exam">
                <Video className="mr-2 h-4 w-4" />
                Live Proctored Exam
              </TabsTrigger>
            </TabsList>
            <TabsContent value="standard-exam" className="mt-6">
               <AssessmentEditor assessments={assessments} onAssessmentsChange={setAssessments} />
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
