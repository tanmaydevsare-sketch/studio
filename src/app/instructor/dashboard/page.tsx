
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Book, CheckCircle, LineChart, Award, Download, Video, Edit, Clock, MessageSquare, Trophy, Eye, Verified, BarChart as BarChartIcon, CheckSquare, Calendar as CalendarIcon } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { gradebookData } from '@/lib/data';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { addDays, format, isSameDay } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const performanceData = {
    averageScore: 88,
    completionRate: 72,
    timeToComplete: '12h 45m',
    engagementLevel: 92,
};

const leaderboardData = [
    { rank: 1, name: 'Charlie Brown', progress: 95, score: 98, avatar: 'https://picsum.photos/seed/student3/100/100' },
    { rank: 2, name: 'Alice Johnson', progress: 75, score: 92, avatar: 'https://picsum.photos/seed/student1/100/100' },
    { rank: 3, name: 'Diana Prince', progress: 20, score: 89, avatar: 'https://picsum.photos/seed/student4/100/100' },
    { rank: 4, name: 'Bob Williams', progress: 40, score: 85, avatar: 'https://picsum.photos/seed/student2/100/100' },
];

const contentEngagementData = {
    mostViewed: [
        { title: 'The Box Model', views: 102, course: 'Intro to Web Dev' },
        { title: 'Promises and Async/Await', views: 95, course: 'Advanced JavaScript' },
        { title: 'HTML Basics', views: 80, course: 'Intro to Web Dev' },
    ],
    quizAnalysis: [
        { title: 'Quiz: HTML Fundamentals', avgScore: 78, course: 'Intro to Web Dev' },
        { title: 'Promise Chain Exercise', avgScore: 65, course: 'Advanced JavaScript' },
    ]
};

const today = new Date();
const scheduleEvents = [
  { date: addDays(today, 1), type: 'class', title: 'Live Class: Advanced CSS Grid', time: '10:00 AM', course: 'Web Development' },
  { date: addDays(today, 2), type: 'deadline', title: 'Quiz: CSS Fundamentals', time: '11:59 PM', course: 'Web Development' },
];


export default function InstructorDashboardPage() {
    const { toast } = useToast();
    const [date, setDate] = useState<Date | undefined>(today);
    const selectedDayEvents = date ? scheduleEvents.filter(event => isSameDay(event.date, date)) : [];

    const handleDownloadReport = (reportType: string) => {
        toast({
            title: "Downloading Report",
            description: `Your "${reportType}" report is being generated and will download shortly.`,
        });
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Dashboard</h2>
                <p className="mt-2 text-muted-foreground">
                    An overview of your course performance and student engagement.
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center">
                <div className="flex-1">
                    <Select defaultValue="intro-to-web-dev">
                        <SelectTrigger className="w-full sm:w-[300px]">
                            <SelectValue placeholder="Select a course" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Courses</SelectItem>
                            <SelectItem value="intro-to-web-dev">Introduction to Web Development</SelectItem>
                            <SelectItem value="advanced-javascript">Advanced JavaScript Concepts</SelectItem>
                            <SelectItem value="ux-design-fundamentals">UX Design Fundamentals</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center gap-2">
                     <Button asChild variant="outline">
                        <Link href="/instructor/grading">
                            <Award className="mr-2 h-4 w-4" /> Go to Grading
                        </Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href="/instructor/certificates">
                            <Award className="mr-2 h-4 w-4" /> Manage Certificates
                        </Link>
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button>
                                <Download className="mr-2 h-4 w-4" />
                                Download Reports
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleDownloadReport('Student Performance Summary')}>Student Performance Summary</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownloadReport('Course Engagement Data')}>Course Engagement Data</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownloadReport('Full Gradebook Export')}>Full Gradebook Export (.csv)</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{performanceData.averageScore}%</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{performanceData.completionRate}%</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Time to Complete</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{performanceData.timeToComplete}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Engagement Level</CardTitle>
                        <BarChartIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{performanceData.engagementLevel}%</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Exam Score</CardTitle>
                        <Verified className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">82%</div>
                        <p className="text-xs text-muted-foreground">All attempts</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>My Agenda</CardTitle>
                                <CardDescription>Your schedule for the upcoming week.</CardDescription>
                            </div>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline">
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date ? format(date, 'PPP') : <span>View Schedule</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <CalendarComponent
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        initialFocus
                                        modifiers={{
                                            hasEvent: scheduleEvents.map(event => event.date),
                                        }}
                                        modifiersClassNames={{
                                            hasEvent: 'bg-primary/20 rounded-full',
                                        }}
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-48 border rounded-md p-4">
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
                                    <div className="text-center py-8">
                                        <p className="text-muted-foreground text-sm">No events for {date ? format(date, 'LLLL d') : 'this day'}.</p>
                                    </div>
                                )}
                                </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
                <div className="space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Student Leaderboard</CardTitle>
                            <CardDescription>Top performers in "Introduction to Web Development".</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[50px]">Rank</TableHead>
                                        <TableHead>Student</TableHead>
                                        <TableHead>Progress</TableHead>
                                        <TableHead className="text-right">Score</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {leaderboardData.map(student => (
                                        <TableRow key={student.rank}>
                                            <TableCell className="font-bold">{student.rank}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarImage src={student.avatar} />
                                                        <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <span>{student.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Progress value={student.progress} className="h-2"/>
                                            </TableCell>
                                            <TableCell className="text-right font-medium">{student.score}%</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                <Eye className="h-5 w-5" />
                                Most Viewed
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                {contentEngagementData.mostViewed.slice(0, 2).map(lesson => (
                                    <li key={lesson.title}>
                                        <p className="font-medium text-sm">{lesson.title}</p>
                                        <p className="text-xs text-muted-foreground">{lesson.views} views</p>
                                    </li>
                                ))}
                                </ul>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                <Edit className="h-5 w-5" />
                                Quiz Analysis
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                {contentEngagementData.quizAnalysis.slice(0,2).map(quiz => (
                                    <li key={quiz.title}>
                                        <p className="font-medium text-sm">{quiz.title}</p>
                                        <p className="text-xs text-muted-foreground">Avg. Score: {quiz.avgScore}%</p>
                                    </li>
                                ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
