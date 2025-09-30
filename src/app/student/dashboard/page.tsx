
'use client';

import React, { useState } from 'react';
import { addDays, format, isSameDay } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Book, CheckCircle, LineChart, Award, Download, Video, Edit, Clock } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { courses, userProgress, gradebookData } from '@/lib/data';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const today = new Date();

const scheduleEvents = [
  { date: addDays(today, 1), type: 'class', title: 'Live Class: Advanced CSS Grid', time: '10:00 AM', course: 'Web Development' },
  { date: addDays(today, 2), type: 'deadline', title: 'Quiz: CSS Fundamentals', time: '11:59 PM', course: 'Web Development' },
  { date: addDays(today, 4), type: 'class', title: 'Live Class: React Hooks Deep Dive', time: '2:00 PM', course: 'Advanced JavaScript' },
  { date: addDays(today, 5), type: 'deadline', title: 'Promise Chain Exercise', time: '11:59 PM', course: 'Advanced JavaScript' },
];

const certificates = [
    { courseName: "Introduction to Web Development", date: "2023-11-15", imageUrl: "https://picsum.photos/seed/cert1/600/400" },
];

export default function StudentDashboardPage() {
    const studentId = 's1'; // Demo student: Alice Johnson
    const [date, setDate] = useState<Date | undefined>(today);

    const userCourses = userProgress.map(progress => {
        const course = courses.find(c => c.id === progress.courseId);
        return { ...course, ...progress };
    }).filter(item => item.title);

    const coursesInProgress = userCourses.filter(c => (c.completedLessons.length / c.totalLessons) < 1).length;
    const completedCourses = userCourses.filter(c => (c.completedLessons.length / c.totalLessons) === 1).length;
    
    const studentGrades = gradebookData.flatMap(g => g.students).filter(s => s.id === studentId);
    const averageScore = studentGrades.length > 0 
        ? Math.round(studentGrades.reduce((acc, s) => acc + s.averageScore, 0) / studentGrades.length) 
        : 0;

    const studentProgressData = userProgress.map(p => {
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

    const stats = [
        { title: "Courses in Progress", value: coursesInProgress, icon: Book },
        { title: "Completed Courses", value: completedCourses, icon: CheckCircle },
        { title: "Average Score", value: `${averageScore}%`, icon: LineChart },
        { title: "Certificates Earned", value: certificates.length, icon: Award },
    ];
    
    const selectedDayEvents = date ? scheduleEvents.filter(event => isSameDay(event.date, date)) : [];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Student Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome back! Here's a summary of your learning journey.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
             <Card>
                <CardHeader>
                    <CardTitle>My Learning</CardTitle>
                    <CardDescription>An overview of your enrolled courses and performance.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course</TableHead>
                                <TableHead className="w-[200px]">Progress</TableHead>
                                <TableHead className="text-center">Score</TableHead>
                                <TableHead className="text-center">Grade</TableHead>
                                 <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {studentProgressData.map(p => (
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
                                    <TableCell className="text-right">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/courses/${p.courseId}`}>Continue Learning</Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                     {studentProgressData.length === 0 && (
                        <div className="text-center py-12">
                            <h3 className="text-xl font-semibold">You're not enrolled in any courses yet.</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Explore our course catalog to get started.
                            </p>
                            <Button asChild className="mt-4">
                                <Link href="/courses">
                                    Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                     )}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>My Certificates</CardTitle>
                    <CardDescription>Download the certificates you've earned upon course completion.</CardDescription>
                </CardHeader>
                <CardContent>
                    {certificates.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2">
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

        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>My Agenda</CardTitle>
                    <CardDescription>Your schedule for the week.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="p-0"
                        modifiers={{
                            hasEvent: scheduleEvents.map(event => event.date),
                        }}
                        modifiersClassNames={{
                            hasEvent: 'bg-primary/20 rounded-full',
                        }}
                    />
                    <div className="mt-4 border-t pt-4">
                         <h4 className="font-semibold mb-2">
                            {date ? format(date, 'EEEE, LLLL d') : 'Select a date'}
                        </h4>
                        <ScrollArea className="h-48">
                             <div className="space-y-4 pr-2">
                                {selectedDayEvents.length > 0 ? selectedDayEvents.map((event, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="flex-shrink-0 mt-1">
                                            {event.type === 'class' ? <Video className="h-5 w-5 text-primary" /> : <Edit className="h-5 w-5 text-destructive" />}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{event.title}</p>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                                                <Clock className="h-3 w-3"/>
                                                {event.time}
                                            </p>
                                            <Badge variant="secondary" className="mt-1 text-xs">{event.course}</Badge>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-muted-foreground text-center text-sm pt-8">No events for this day.</p>
                                )}
                             </div>
                        </ScrollArea>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
