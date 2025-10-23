

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCheck, CircleDotDashed, Verified, LineChart, Users, Percent, MessageSquare, Download, PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { gradebookData, Gradebook, StudentGrade, assignments } from '@/lib/data';
import type { SavedCertificateTemplate, Assignment, Submission } from '@/lib/types';
import { GradingDialog } from '@/components/grading-dialog';
import { CertificateDesigner, SavedTemplatesGallery } from '@/components/certificate-designer';
import { GradebookTabContent } from '@/components/gradebook-tab-content';
import { Label } from '@/components/ui/label';

function CertificatesTabContent() {
  const [designerOpen, setDesignerOpen] = React.useState(false);
  const [designerContent, setDesignerContent] = React.useState<'gallery' | 'designer'>('designer');
  const [selectedTemplate, setSelectedTemplate] = React.useState<SavedCertificateTemplate | null>(null);

  const handleCreateNew = () => {
    setSelectedTemplate(null);
    setDesignerContent('designer');
    setDesignerOpen(true);
  }
  
  const handleOpenGallery = () => {
      setSelectedTemplate(null);
      setDesignerContent('gallery');
      setDesignerOpen(true);
  }

  const handleSelectTemplate = (template: SavedCertificateTemplate) => {
    setSelectedTemplate(template);
    setDesignerContent('designer');
    // The dialog is already open, we just change its content
  }

  return (
    <>
       <Card>
          <CardHeader className="flex flex-row justify-between items-start">
            <div>
              <CardTitle>Certificate Templates</CardTitle>
              <CardDescription>
                Manage your institution's certificate templates or create a new one.
              </CardDescription>
            </div>
            <div className="flex gap-2">
                <Button variant="secondary" onClick={handleOpenGallery}>Use a Template</Button>
                <Button onClick={handleCreateNew}><PlusCircle className="mr-2 h-4 w-4" />Create New</Button>
            </div>
          </CardHeader>
          <CardContent>
             <div className="text-center py-20 border-dashed border-2 rounded-lg">
                 <Verified className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground mt-4">You don't have any templates yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Use the buttons above to create or select a template.</p>
            </div>
          </CardContent>
        </Card>
      
      <Dialog open={designerOpen} onOpenChange={setDesignerOpen}>
        <DialogContent className="max-w-7xl h-[90vh] flex flex-col p-0 gap-0">
          <DialogHeader className="p-4 border-b">
            <DialogTitle>
                {designerContent === 'gallery' ? 'Select a Template' : 'Certificate Designer'}
            </DialogTitle>
             <DialogDescription>
                {designerContent === 'gallery' ? 'Choose a pre-made template to get started quickly.' : 'Design your certificate. Your changes are saved automatically.'}
            </DialogDescription>
          </DialogHeader>

          <div className="flex-grow min-h-0">
            {designerContent === 'gallery' ? (
                <SavedTemplatesGallery 
                    onSelectTemplate={handleSelectTemplate} 
                    onBack={() => setDesignerContent('designer')}
                />
            ) : (
                <CertificateDesigner 
                    key={selectedTemplate?.id || 'new'}
                    template={selectedTemplate}
                    onClose={() => setDesignerOpen(false)} 
                />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default function GradingPage() {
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
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading & Certificates</h2>
          <p className="mt-2 text-muted-foreground">
            Oversee grading and certificate issuance for your institution.
          </p>
        </div>
      </div>

      <Tabs defaultValue="queue" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="queue">
            <BookCheck className="mr-2 h-4 w-4" />
            Submission Queue
          </TabsTrigger>
          <TabsTrigger value="gradebook">
            <CircleDotDashed className="mr-2 h-4 w-4" />
            Gradebook
          </TabsTrigger>
           <TabsTrigger value="certificates">
            <Verified className="mr-2 h-4 w-4" />
            Certificates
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
        <TabsContent value="certificates" className="mt-6">
          <CertificatesTabContent />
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
