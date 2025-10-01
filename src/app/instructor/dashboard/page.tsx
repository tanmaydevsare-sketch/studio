
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, HelpCircle, Users, Video, DollarSign, Star, Download, Calendar as CalendarIcon, LineChart as LineChartIcon, Award, Verified, CheckSquare, Edit, Clock, Globe, Megaphone, Book, Trophy, Eye, CheckCircle, BarChart } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { addDays, format, isSameDay } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, Line, LineChart as RechartsLineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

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
}


const today = new Date();

const scheduleEvents = [
  { date: addDays(today, 1), type: 'class', title: 'Live Class: Advanced CSS Grid', time: '10:00 AM', course: 'Web Development' },
  { date: addDays(today, 2), type: 'deadline', title: 'Quiz: CSS Fundamentals', time: '11:59 PM', course: 'Web Development' },
  { date: addDays(today, 4), type: 'class', title: 'Live Class: React Hooks Deep Dive', time: '2:00 PM', course: 'Advanced JavaScript' },
  { date: addDays(today, 5), type: 'deadline', title: 'Promise Chain Exercise', time: '11:59 PM', course: 'Advanced JavaScript' },
];

const salesData = [
  { month: 'Jan', sales: 400 },
  { month: 'Feb', sales: 300 },
  { month: 'Mar', sales: 500 },
  { month: 'Apr', sales: 450 },
  { month: 'May', sales: 600 },
  { month: 'Jun', sales: 700 },
];

const trafficData = [
  { source: 'Direct', visitors: 3000 },
  { source: 'Social', visitors: 1800 },
  { source: 'Referral', visitors: 1200 },
  { source: 'Organic', visitors: 2500 },
];

const chartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--primary))',
  },
  visitors: {
    label: 'Visitors',
    color: 'hsl(var(--primary))',
  },
};


export default function InstructorDashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [date, setDate] = useState<Date | undefined>(today);
    const [dateRange, setDateRange] = useState<DateRange | undefined>({
        from: addDays(new Date(), -29),
        to: new Date(),
    });
    const { toast } = useToast();

    const handleDownloadReport = (reportType: string) => {
        toast({
            title: "Downloading Report",
            description: `Your "${reportType}" report is being generated and will download shortly.`,
        });
    };

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    setRole(userRole);
  }, []);

  const isIndependent = role === 'Independent Instructor';
  const selectedDayEvents = date ? scheduleEvents.filter(event => isSameDay(event.date, date)) : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
                {isIndependent ? "Creator Dashboard" : "Instructor Dashboard"}
            </h2>
            <p className="mt-2 text-muted-foreground">
              Your central hub for activities and performance.
            </p>
        </div>
         {isIndependent && (
            <div className="flex items-center gap-2 mt-4 sm:mt-0">
                <Button asChild variant="outline"><Link href="/independent-instructor/website"><Globe className="mr-2 h-4 w-4" /> My Website</Link></Button>
                <Button asChild variant="outline"><Link href="/independent-instructor/marketing"><Megaphone className="mr-2 h-4 w-4" /> Marketing</Link></Button>
                <Button asChild variant="outline"><Link href="/instructor/grading"><Award className="mr-2 h-4 w-4" /> Certificates</Link></Button>
            </div>
        )}
      </div>

       {isIndependent && (
          <div className="flex items-center gap-2 mt-4 sm:mt-0">
            <Popover>
                <PopoverTrigger asChild>
                    <Button id="date" variant={"outline"} className="w-full sm:w-auto justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <span>Last 30 Days</span>
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                    <CalendarComponent initialFocus mode="range" numberOfMonths={2} />
                </PopoverContent>
            </Popover>
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Report
            </Button>
        </div>
       )}


      {isIndependent ? (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,408</div>
                        <p className="text-xs text-muted-foreground">+20.1%</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Enrollments</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2,350</div>
                        <p className="text-xs text-muted-foreground">+180.1%</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Exams Sold</CardTitle>
                        <CheckSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">78</div>
                        <p className="text-xs text-muted-foreground">+12</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Exam Score</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">82%</div>
                        <p className="text-xs text-muted-foreground">All attempts</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top Course</CardTitle>
                        <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-lg font-bold truncate">Adv. JavaScript</div>
                        <p className="text-xs text-muted-foreground">Highest earner</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                        <LineChartIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12.5%</div>
                        <p className="text-xs text-muted-foreground">+2%</p>
                    </CardContent>
                </Card>
            </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>My Agenda</CardTitle>
                        <CardDescription>Your schedule for the upcoming week.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <CalendarComponent
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="p-0 border rounded-md"
                                modifiers={{ hasEvent: scheduleEvents.map(event => event.date) }}
                                modifiersClassNames={{ hasEvent: 'bg-primary/20 rounded-full' }}
                            />
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-semibold mb-2 text-base">
                                        {date ? format(date, 'EEEE, LLLL d') : 'Select a date'}
                                    </h4>
                                    <ScrollArea className="h-24 border rounded-md p-2">
                                        <div className="space-y-2 pr-2">
                                            {selectedDayEvents.length > 0 ? selectedDayEvents.map((event, i) => (
                                                <div key={i} className="flex items-start gap-3">
                                                    <div className="flex-shrink-0 mt-1">
                                                        {event.type === 'class' ? <Video className="h-5 w-5 text-primary" /> : <Edit className="h-5 w-5 text-destructive" />}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-sm leading-tight">{event.title}</p>
                                                        <Badge variant="secondary" className="mt-1 text-xs">{event.course}</Badge>
                                                    </div>
                                                </div>
                                            )) : (
                                                <p className="text-muted-foreground text-center text-sm pt-4">No events.</p>
                                            )}
                                        </div>
                                    </ScrollArea>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2 text-base">Reminders</h4>
                                    <ul className="space-y-2">
                                        {scheduleEvents.filter(e => e.type === 'class').slice(0, 2).map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-sm">
                                                <Video className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                                                <div>
                                                    <p className="font-semibold">{item.title}</p>
                                                    <p className="text-xs text-muted-foreground">{item.time}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Sales Analytics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ChartContainer config={chartConfig} className="w-full h-[150px]">
                             <RechartsLineChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                                <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `$${value}`} />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" dot={false} />
                            </RechartsLineChart>
                        </ChartContainer>
                         <ChartContainer config={chartConfig} className="w-full h-[150px]">
                            <RechartsBarChart data={trafficData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="source" tickLine={false} axisLine={false} fontSize={12} />
                                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                                <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                                <Bar dataKey="visitors" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </RechartsBarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
      ) : (
        <div className="space-y-8">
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

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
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
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{performanceData.engagementLevel}%</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Exams Sold</CardTitle>
                        <CheckSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">78</div>
                        <p className="text-xs text-muted-foreground">+12</p>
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

            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-3">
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
                </div>
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                               <Eye className="h-5 w-5" />
                               Most Viewed Lessons
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                               {contentEngagementData.mostViewed.map(lesson => (
                                   <li key={lesson.title}>
                                       <p className="font-medium">{lesson.title}</p>
                                       <p className="text-sm text-muted-foreground">{lesson.views} views</p>
                                   </li>
                               ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                               <Edit className="h-5 w-5" />
                               Quiz/Assignment Analysis
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                             <ul className="space-y-3">
                               {contentEngagementData.quizAnalysis.map(quiz => (
                                   <li key={quiz.title}>
                                       <p className="font-medium">{quiz.title}</p>
                                       <p className="text-sm text-muted-foreground">Average Score: {quiz.avgScore}%</p>
                                   </li>
                               ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
