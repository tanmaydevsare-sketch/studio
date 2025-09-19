

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Video, FileText } from 'lucide-react';
import { ProctoredExamCreator } from '@/components/proctored-exam-creator';
import { ExamQuestionEditor } from '@/components/exam-question-editor';
import { useState } from 'react';
import type { Assessment } from '@/lib/types';

export default function AssessmentsPage() {
  const [exams, setExams] = useState<Assessment[]>([]);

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
               <ExamQuestionEditor exams={exams} onExamsChange={setExams} />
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
