
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, HelpCircle, Users, Video, DollarSign, Star, Download, Calendar as CalendarIcon, LineChart as LineChartIcon, Award, Verified, CheckSquare } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { addDays, format } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, Line, LineChart as RechartsLineChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const stats = [
  { title: "Enrolled Students", value: "1,250", icon: Users },
  { title: "Active Courses", value: "8", icon: BookOpen },
  { title: "Assignments to Grade", value: "24", icon: HelpCircle },
  { title: "Next Live Class", value: "Tomorrow, 10:00 AM", icon: Calendar },
];

const recentCourses = [
  { id: "intro-to-web-dev", title: "Introduction to Web Development" },
  { id: "advanced-javascript", title: "Advanced JavaScript Concepts" },
  { id: "ux-design-fundamentals", title: "UX Design Fundamentals" },
];

const upcomingClasses = [
    { title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const recentSubmissions = [
    { student: "Alice Johnson", course: "Intro to Web Dev", assignment: "HTML Final Project" },
    { student: "Bob Williams", course: "Advanced JavaScript", assignment: "Promise Chain Exercise" },
    { student: "Charlie Brown", course: "Intro to Web Dev", assignment: "CSS Box Model HW" },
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
  const [date, setDate] = useState<DateRange | undefined>({
      from: addDays(new Date(), -29),
      to: new Date(),
  });

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    setRole(userRole);
  }, []);

  const isIndependent = role === 'Independent Instructor';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center">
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
      </div>


      {isIndependent ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">$12,408</div>
                            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Enrollments</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+2,350</div>
                            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                            <LineChartIcon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12.5%</div>
                            <p className="text-xs text-muted-foreground">+2% from last month</p>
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
                            <CardTitle className="text-sm font-medium">Exams Sold</CardTitle>
                            <CheckSquare className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">78</div>
                             <p className="text-xs text-muted-foreground">+12 from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Avg. Exam Score</CardTitle>
                            <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">82%</div>
                            <p className="text-xs text-muted-foreground">Across all attempts</p>
                        </CardContent>
                    </Card>
                </div>
                 <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Sales Over Time</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <ChartContainer config={chartConfig} className="w-full h-[200px]">
                                 <RechartsLineChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                                    <YAxis tickLine={false} axisLine={false} fontSize={12} />
                                    <Tooltip content={<ChartTooltipContent />} />
                                    <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" dot={false} />
                                </RechartsLineChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Traffic Sources</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer config={chartConfig} className="w-full h-[200px]">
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
            <div className="lg:col-span-1 space-y-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-base">Your Courses</CardTitle>
                        <Button asChild variant="link" className="text-xs -my-2 -mx-4">
                            <Link href="/instructor/courses">View All</Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <ul className="space-y-3">
                            {recentCourses.slice(0,2).map(course => (
                                <li key={course.id} className="flex items-center justify-between text-sm">
                                    <span className="font-medium truncate">{course.title}</span>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={`/instructor/courses`}>Manage</Link>
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                       <CardTitle className="text-base">Upcoming Classes</CardTitle>
                       <Button asChild variant="link" className="text-xs -my-2 -mx-4">
                            <Link href="/instructor/live-classes">View All</Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <ul className="space-y-3">
                            {upcomingClasses.slice(0,1).map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm">
                                    <Video className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold">{item.title}</p>
                                        <p className="text-xs text-muted-foreground">{item.time}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                       <CardTitle className="text-base">Certificate Management</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className="text-sm text-muted-foreground mb-3">Create and manage certificates for your students.</p>
                        <Button className="w-full" asChild>
                           <Link href="/instructor/grading">
                                <Verified className="mr-2 h-4 w-4"/>
                                Design Certificates
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      ) : (
        <>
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
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Your Courses</CardTitle>
                            <Button asChild variant="link">
                               <Link href="/instructor/courses">View All</Link>
                            </Button>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                            <ul className="space-y-3">
                                {recentCourses.map(course => (
                                    <li key={course.id} className="flex items-center justify-between">
                                        <span className="font-medium">{course.title}</span>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/instructor/courses`}>Manage</Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    <h3 className="text-xl font-bold font-heading pt-4">Recent Student Submissions</h3>
                    <Card>
                        <CardContent className="p-4">
                            <ul className="space-y-3">
                                {recentSubmissions.map((sub, i) => (
                                    <li key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <span className="font-semibold">{sub.student}</span>
                                            <span className="text-muted-foreground"> submitted </span>
                                            <span className="font-medium">{sub.assignment}</span>
                                        </div>
                                        <Button asChild variant="secondary" size="sm" className="mt-2 sm:mt-0">
                                            <Link href="/instructor/grading">Go to Grading</Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-4">
                    <h3 className="text-xl font-bold font-heading">Upcoming Classes</h3>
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
                                <Link href="/instructor/live-classes">View all classes <ArrowRight className="ml-2 h-4 w-4"/></Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
      )}
    </div>
  );
}
