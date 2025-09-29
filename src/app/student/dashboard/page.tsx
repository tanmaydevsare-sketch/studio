
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Book, CheckCircle, LineChart, Award, Download, Video } from 'lucide-react';
import { CourseProgressCard } from '@/components/course-progress-card';
import { courses, userProgress, gradebookData } from '@/lib/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';

const upcomingClasses = [
    { title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const certificates = [
    { courseName: "Introduction to Web Development", date: "2023-11-15", imageUrl: "https://picsum.photos/seed/cert1/600/400" },
];

export default function StudentDashboardPage() {
    const studentId = 's1'; // Demo student: Alice Johnson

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

      <div className="grid gap-8 md:grid-cols-1">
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
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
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

        <div className="space-y-4">
             <h3 className="text-xl font-bold font-heading">Upcoming Live Classes</h3>
             <Card>
                <CardContent className="p-4">
                     <ul className="space-y-4">
                        {upcomingClasses.map((item, i) => (
                             <li key={i} className="flex items-start gap-3">
                                 <Video className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                 <div>
                                     <p className="font-semibold">{item.title}</p>
                                     <p className="text-sm text-muted-foreground">{item.time}</p>
                                      <p className="text-xs text-muted-foreground/80">{item.course}</p>
                                 </div>
                             </li>
                        ))}
                    </ul>
                    <Button className="w-full mt-4" asChild>
                        <Link href="/student/schedule">View all classes <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
