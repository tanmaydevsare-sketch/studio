

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Assessment } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const ExamEditor = dynamic(
  () => import('@/components/exam-editor'),
  { 
    ssr: false,
    loading: () => (
      <div className="p-6">
        <Skeleton className="h-8 w-1/2 mb-4" />
        <Skeleton className="h-4 w-3/4 mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    )
  }
);


const initialExams: Assessment[] = [
  {
    id: 'exam-1',
    title: 'Mid-term Exam: Web Dev Fundamentals',
    proctored: true,
    questions: [
      { id: 'q1', type: 'multiple-choice', question: 'What does HTML stand for?', options: [{id: 'o1', text: 'HyperText Markup Language'}], points: 5, correctOptionId: 'o1'},
      { id: 'q2', type: 'true-false', question: 'CSS is a programming language.', answer: false, points: 5}
    ]
  },
  {
    id: 'exam-2',
    title: 'Quiz: Advanced JavaScript',
    proctored: false,
    questions: [
      { id: 'q3', type: 'short-answer', question: 'What is a closure in JavaScript?', points: 10}
    ]
  }
];


export default function AssessmentsPage() {
  const [exams, setExams] = useState<Assessment[]>(initialExams);
  const [editingExam, setEditingExam] = useState<Assessment | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleAddNew = () => {
    setEditingExam(null); // No existing exam data for a new one
    setIsEditorOpen(true);
  };

  const handleEdit = (exam: Assessment) => {
    setEditingExam(exam);
    setIsEditorOpen(true);
  };

  const handleDelete = (examId: string) => {
    setExams(prev => prev.filter(e => e.id !== examId));
  };
  
  const handleSave = (examToSave: Assessment) => {
    const exists = exams.some(e => e.id === examToSave.id);
    if(exists) {
      setExams(prev => prev.map(e => e.id === examToSave.id ? examToSave : e));
    } else {
      // Create a unique ID for the new exam before saving.
      const newExamWithId = { ...examToSave, id: `exam-${Date.now()}` };
      setExams(prev => [...prev, newExamWithId]);
    }
    setIsEditorOpen(false);
    setEditingExam(null);
  };


  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Examinations</h2>
        <p className="mt-2 text-muted-foreground">
          Create, manage, and grade formal examinations for your courses.
        </p>
      </div>
      
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Examination History</CardTitle>
            <CardDescription>
              A record of all standard and proctored exams you have created.
            </CardDescription>
          </div>
          <Button onClick={handleAddNew}>
            <PlusCircle className="mr-2 h-4 w-4" /> Create New Exam
          </Button>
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
                       <div className="flex justify-end gap-2">
                         <Button variant="outline" size="sm" onClick={() => handleEdit(exam)}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                         <Button variant="ghost" size="icon" onClick={() => handleDelete(exam.id)}><Trash2 className="h-4 w-4" /></Button>
                       </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <div className="text-center py-10 border-dashed border-2 rounded-lg">
                <p className="text-muted-foreground">No exams created yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Use the button above to create your first exam.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
        <DialogContent className="max-w-7xl h-[95vh]">
          <DialogHeader>
            <DialogTitle>Examination Editor</DialogTitle>
          </DialogHeader>
          {isEditorOpen && (
            <ExamEditor 
              key={editingExam?.id || 'new'}
              exam={editingExam} 
              onSave={handleSave} 
              onClose={() => setIsEditorOpen(false)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
