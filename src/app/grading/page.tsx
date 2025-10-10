

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCheck, CircleDotDashed, Verified, LineChart, Users, Percent, MessageSquare, Download, PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { gradebookData, Gradebook, StudentGrade, assignments } from '@/lib/data';
import type { SavedCertificateTemplate, Assignment, Submission } from '@/lib/types';
import { GradingDialog } from '@/components/grading-dialog';
import { useToast } from '@/components/ui/use-toast';
import { CertificateDesigner, SavedTemplatesGallery } from '@/components/certificate-designer';
import { Label } from '@/components/ui/label';

function GradebookTabContent() {
    const [selectedCourseId, setSelectedCourseId] = React.useState<string>('intro-to-web-dev');
    
    const selectedGradebook: Gradebook | undefined = gradebookData.find(g => g.courseId === selectedCourseId);

    const handleCourseChange = (courseId: string) => {
        setSelectedCourseId(courseId);
    };

    return (
        <Card>
            <CardHeader className="border-b">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <CardTitle>Gradebook</CardTitle>
                        <CardDescription>
                            Review student performance and track progress across your courses.
                        </CardDescription>
                    </div>
                     <div className="flex items-center gap-4">
                        <Select onValueChange={handleCourseChange} defaultValue={selectedCourseId}>
                            <SelectTrigger className="w-full sm:w-[300px]">
                                <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                            <SelectContent>
                                {gradebookData.map(g => (
                                     <SelectItem key={g.courseId} value={g.courseId}>{g.courseName}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                 {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Class Average</CardTitle>
                            <LineChart className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{selectedGradebook?.classAverage ?? 'N/A'}%</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Enrolled Students</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{selectedGradebook?.students.length ?? 0}</div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                            <Percent className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{selectedGradebook?.completionRate ?? 'N/A'}%</div>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Student Table */}
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Avg. Score</TableHead>
                            <TableHead>Graded Assignments</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {selectedGradebook?.students.map((student: StudentGrade) => (
                            <TableRow key={student.id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage src={student.avatar} />
                                            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{student.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Progress value={student.progress} className="h-2 w-[100px]" />
                                </TableCell>
                                <TableCell>
                                    <span className="font-medium">{student.averageScore}%</span>
                                </TableCell>
                                <TableCell>
                                    {student.gradedAssignments}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" className="mr-2" disabled>View Details</Button>
                                    <Button variant="ghost" size="sm"><MessageSquare className="mr-2 h-4 w-4" /> Message</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                {selectedGradebook?.students.length === 0 && (
                     <p className="text-center py-10 text-muted-foreground">No students in this course yet.</p>
                )}

            </CardContent>
        </Card>
    );
}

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
