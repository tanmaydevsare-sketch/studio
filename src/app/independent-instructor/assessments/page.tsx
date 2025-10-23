

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, Edit, Trash2, HelpCircle, DollarSign } from 'lucide-react';
import { useState } from 'react';
import type { Examination } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ExamEditor } from '@/components/exam-editor';
import { examinations as initialExaminations, courses } from '@/lib/data';
import { produce } from 'immer';
import { useToast } from '@/components/ui/use-toast';


const instructorId = 'Jane Doe'; // Mock logged-in instructor

export default function ExaminationsPage() {
  const { toast } = useToast();
  const [exams, setExams] = useState<Examination[]>(() => 
    initialExaminations.filter(a => a.instructorId === instructorId)
  );
  const [editingExam, setEditingExam] = useState<Examination | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleAddNew = () => {
    const newExam: Examination = {
        id: `exam-${Date.now()}`,
        title: 'New Untitled Exam',
        questions: [],
        proctored: false,
        courseId: 'standalone', // Default to standalone
        instructorId: instructorId,
        status: 'upcoming',
        dueDate: new Date().toISOString().split('T')[0],
        price: 0,
    };
    setEditingExam(newExam);
    setIsEditorOpen(true);
  };

  const handleEdit = (exam: Examination) => {
    setEditingExam(exam);
    setIsEditorOpen(true);
  };

  const handleDelete = (examId: string) => {
    setExams(prev => prev.filter(e => e.id !== examId));
  };
  
  const handleSave = (examToSave: Examination) => {
      setExams(produce(draft => {
        const index = draft.findIndex(e => e.id === examToSave.id);
        if (index !== -1) {
            draft[index] = examToSave;
        } else {
            draft.push(examToSave);
        }
      }));
    setIsEditorOpen(false);
    setEditingExam(null);
  };


  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Examinations</h2>
        <p className="mt-2 text-muted-foreground">
          Create, manage, and sell standalone examinations.
        </p>
      </div>
      
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Examination Manager</CardTitle>
            <CardDescription>
              A record of all exams you have created.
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
                  <TableHead>Course</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exams.map(exam => (
                  <TableRow key={exam.id}>
                    <TableCell className="font-medium">{exam.title}</TableCell>
                    <TableCell>{exam.courseId === 'standalone' ? 'Standalone' : 'Linked'}</TableCell>
                    <TableCell>
                      <Badge variant={exam.proctored ? 'destructive' : 'secondary'}>
                        {exam.proctored ? 'Live Proctored' : 'Standard'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                        {exam.price && exam.price > 0 ? (
                            <span className="font-semibold">${exam.price.toFixed(2)}</span>
                        ) : (
                            <span className="text-muted-foreground">Free</span>
                        )}
                    </TableCell>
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
                <HelpCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground mt-4">No exams created yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Use the button above to create your first exam.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
        <DialogContent className="max-w-7xl h-[95vh] flex flex-col">
          <DialogHeader>
             <DialogTitle>Examination Editor</DialogTitle>
             <DialogDescription>Create or edit your exam questions and settings. You can sell exams separately from courses.</DialogDescription>
          </DialogHeader>
          {isEditorOpen && (
            <ExamEditor 
              key={editingExam?.id || 'new'}
              exam={editingExam} 
              onSave={handleSave} 
              onClose={() => setIsEditorOpen(false)} 
              allowStandalone
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
