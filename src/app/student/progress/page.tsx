
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, CheckCircle, Award, BookOpen, Download } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { gradebookData, userProgress } from '@/lib/data';
import Image from 'next/image';

const studentId = 's1'; // Demo student: Alice Johnson

const studentGrades = gradebookData.flatMap(g => g.students).filter(s => s.id === studentId);
const averageScore = studentGrades.length > 0
    ? Math.round(studentGrades.reduce((acc, s) => acc + s.averageScore, 0) / studentGrades.length)
    : 0;

const studentProgress = userProgress.map(p => {
    const course = gradebookData.find(g => g.courseId === p.courseId);
    const studentData = course?.students.find(s => s.id === studentId);
    if (!course || !studentData) return null;
    return {
        ...p,
        courseName: course.courseName,
        progress: studentData.progress,
        score: studentData.averageScore,
        grade: studentData.averageScore >= 90 ? 'A' : studentData.averageScore >= 80 ? 'B' : 'C'
    };
}).filter(Boolean);

const completedCoursesCount = studentProgress.filter(p => p!.progress === 100).length;


const certificates = [
    { courseName: "Introduction to Web Development", date: "2023-11-15", imageUrl: "https://picsum.photos/seed/cert1/600/400" },
    // Add more completed courses here to see more certificates
];


export default function MyProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Progress</h2>
        <p className="mt-2 text-muted-foreground">
          Track your learning journey, view grades, and access your certificates.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall Average</CardTitle>
                    <LineChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{averageScore}%</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{completedCoursesCount}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Certificates Earned</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{certificates.length}</div>
                </CardContent>
            </Card>
       </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Course Performance
          </CardTitle>
          <CardDescription>A detailed breakdown of your progress in each course.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead className="w-[200px]">Progress</TableHead>
                    <TableHead className="text-center">Score</TableHead>
                    <TableHead className="text-center">Grade</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {studentProgress.map(p => (
                    p &&
                    <TableRow key={p.courseId}>
                        <TableCell className="font-medium">{p.courseName}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Progress value={p.progress} className="h-2 flex-1" />
                                <span className="text-xs font-semibold">{p.progress}%</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-center font-medium">{p.score}%</TableCell>
                        <TableCell className="text-center font-bold">{p.grade}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                My Certificates
            </CardTitle>
            <CardDescription>Download the certificates you've earned upon course completion.</CardDescription>
        </CardHeader>
        <CardContent>
            {certificates.length > 0 ? (
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {certificates.map(cert => (
                        <div key={cert.courseName} className="border rounded-lg overflow-hidden group">
                           <div className="relative aspect-video bg-muted">
                                <Image src={cert.imageUrl} alt={cert.courseName} fill className="object-cover" data-ai-hint="modern certificate" />
                           </div>
                           <div className="p-4 space-y-1">
                               <h3 className="font-semibold">{cert.courseName}</h3>
                               <p className="text-sm text-muted-foreground">Issued: {cert.date}</p>
                               <Button variant="outline" size="sm" className="w-full mt-2">
                                   <Download className="mr-2 h-4 w-4"/>
                                   Download
                                </Button>
                           </div>
                        </div>
                    ))}
                 </div>
            ) : (
                <p className="text-center py-10 text-muted-foreground">No certificates earned yet.</p>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
