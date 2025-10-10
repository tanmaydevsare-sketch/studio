
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Users, Percent, MessageSquare, Download } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { gradebookData, Gradebook, StudentGrade } from '@/lib/data';
import { useToast } from '@/components/ui/use-toast';

export function GradebookTabContent() {
    const { toast } = useToast();
    const [selectedCourseId, setSelectedCourseId] = React.useState<string>('intro-to-web-dev');
    
    const selectedGradebook: Gradebook | undefined = gradebookData.find(g => g.courseId === selectedCourseId);

    const handleCourseChange = (courseId: string) => {
        setSelectedCourseId(courseId);
    };

    const handleExport = () => {
        toast({
            title: "Exporting Gradebook",
            description: "Your gradebook for the selected course is being generated."
        })
    }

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
                        <Button variant="outline" onClick={handleExport}>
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
