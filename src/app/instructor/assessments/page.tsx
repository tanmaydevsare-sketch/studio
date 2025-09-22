

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Video, FileText, PlusCircle, Edit, Trash2 } from 'lucide-react';
import { ProctoredExamCreator } from '@/components/proctored-exam-creator';
import { ExamQuestionEditor } from '@/components/exam-question-editor';
import { useState } from 'react';
import type { Assessment } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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
            Examination History
          </CardTitle>
          <CardDescription>
            A record of all standard and proctored exams you have created.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {exams.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Exam Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Questions</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exams.map(exam => (
                  <TableRow key={exam.id}>
                    <TableCell className="font-medium">{exam.title}</TableCell>
                    <TableCell>
                      <Badge variant={exam.proctored ? 'destructive' : 'secondary'}>
                        {exam.proctored ? 'Live Proctored' : 'Standard'}
                      </Badge>
                    </TableCell>
                    <TableCell>{exam.questions.length}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                       <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <div className="text-center py-10 border-dashed border-2 rounded-lg">
                <p className="text-muted-foreground">No exams created yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Use the builder below to create your first exam.</p>
            </div>
          )}
        </CardContent>
      </Card>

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
                New Live Proctored Exam
              </TabsTrigger>
            </TabsList>
            <TabsContent value="standard-exam" className="mt-6">
               <ExamQuestionEditor exams={exams} onExamsChange={setExams} />
            </TabsContent>
             <TabsContent value="proctored-exam" className="mt-6">
              <ProctoredExamCreator onExamCreate={(exam) => setExams(prev => [...prev, exam])} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
