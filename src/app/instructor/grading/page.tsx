

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCheck, CircleDotDashed, Verified, LineChart, Users, Percent, MessageSquare, Download, PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CertificateDesigner, SavedTemplatesGallery } from '@/components/certificate-designer';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { gradebookData, Gradebook, StudentGrade } from '@/lib/data';
import type { SavedCertificateTemplate } from '@/lib/types';
import { GradingDialog } from '@/components/grading-dialog';

const submissions = [
  { student: { name: "Alice Johnson", id: "s1" }, course: "Intro to Web Dev", assignment: { name: "HTML Final Project" }, submitted: "2 hours ago" },
  { student: { name: "Bob Williams", id: "s2" }, course: "Advanced JavaScript", assignment: { name: "Promise Chain Exercise" }, submitted: "Yesterday" },
  { student: { name: "Charlie Brown", id: "s3" }, course: "Intro to Web Dev", assignment: { name: "CSS Box Model HW" }, submitted: "3 days ago" },
];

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
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" size="sm" className="mr-2">View Details</Button>
                                        </DialogTrigger>
                                        <GradingDialog student={student} assignment={{ name: 'Example Submission' }} />
                                    </Dialog>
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

export default function GradingPage() {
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
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading & Certificates</h2>
          <p className="mt-2 text-muted-foreground">
            A unified hub for all grading tasks and certificate management.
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
            Certificate Management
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
                {submissions.map((sub, i) => {
                  const studentData = gradebookData.flatMap(g => g.students).find(s => s.id === sub.student.id);
                  return (
                    <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">{sub.assignment.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">{sub.student.name}</span> in <span className="italic">{sub.course}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">Submitted: {sub.submitted}</p>
                      </div>
                      {studentData && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button>Grade Now</Button>
                          </DialogTrigger>
                          <GradingDialog student={studentData} assignment={sub.assignment} />
                        </Dialog>
                      )}
                    </div>
                  );
                })}
                {submissions.length === 0 && (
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
            <Card>
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle>Certificate Management</CardTitle>
                  <CardDescription>
                    Manage your existing certificate templates or create a new one.
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={handleOpenGallery}>Use a Template</Button>
                    <Button onClick={handleCreateNew}><PlusCircle className="mr-2 h-4 w-4" />Create New</Button>
                </div>
              </CardHeader>
              <CardContent>
                 <div className="text-center py-20 border-dashed border-2 rounded-lg">
                    <p className="text-muted-foreground">You don't have any templates yet.</p>
                    <p className="text-sm text-muted-foreground mt-2">Use the buttons above to create or select a template.</p>
                </div>
              </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
      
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
    </div>
  );
}
