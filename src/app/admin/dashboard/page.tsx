
'use client';

import { BarChart as BarChartIcon, BookOpen, DollarSign, Users, CheckCircle, Activity, ArrowRight, Download, LineChart as LineChartIcon, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


const stats = [
    { title: 'Total Students', value: '1,250', icon: Users },
    { title: 'Total Instructors', value: '75', icon: Users },
    { title: 'Courses Offered', value: '58', icon: BookOpen },
    { title: 'Completion Rate', value: '82%', icon: CheckCircle },
];

const recentActivity = [
    { description: 'New instructor John Smith joined.', time: '2 hours ago' },
    { description: 'Course "Advanced JavaScript" was published.', time: '5 hours ago' },
    { description: '50 new students enrolled in "Intro to Web Dev".', time: '1 day ago' },
];

const enrollmentData = [
  { month: 'Jan', enrollments: 400 },
  { month: 'Feb', enrollments: 300 },
  { month: 'Mar', enrollments: 500 },
  { month: 'Apr', enrollments: 450 },
  { month: 'May', enrollments: 600 },
  { month: 'Jun', enrollments: 700 },
];

const completionData = [
  { course: 'Web Dev', rate: 85 },
  { course: 'Adv. JS', rate: 72 },
  { course: 'UX Design', rate: 91 },
  { course: 'Data Sci', rate: 68 },
];

const reports = [
    { title: 'Student Progress Summary', description: 'Overall progress and scores for all students.', icon: Users },
    { title: 'Course Engagement Report', description: 'Detailed analytics on how students interact with course materials.', icon: Activity },
    { title: 'Completion Rate Analysis', description: 'Breakdown of course completion rates by course and cohort.', icon: CheckCircle },
    { title: 'Full Gradebook Export', description: 'A complete CSV export of all grades for all students.', icon: BarChartIcon },
];

const chartConfig = {
  enrollments: {
    label: 'Enrollments',
    color: 'hsl(var(--primary))',
  },
  rate: {
    label: 'Completion Rate',
    color: 'hsl(var(--primary))',
  },
};

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Admin Dashboard</h2>
                <p className="mt-2 text-muted-foreground">
                    Welcome! Here's an overview of your institution's activity.
                </p>
            </div>
            
            <Card className="bg-primary/10 border-primary/20">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Download className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                        <CardTitle>Export Your Project</CardTitle>
                        <CardDescription className="mt-1 text-primary/80">
                            You can download all your project files at any time. Look for the "Download Code" button in the file explorer toolbar to your left.
                        </CardDescription>
                    </div>
                    <ArrowLeft className="h-10 w-10 text-primary ml-auto hidden md:block" />
                </CardHeader>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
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

            <Tabs defaultValue="analytics">
                <TabsList>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    <TabsTrigger value="reports">Reports</TabsTrigger>
                    <TabsTrigger value="activity">Recent Activity</TabsTrigger>
                </TabsList>
                <TabsContent value="analytics" className="mt-4">
                     <div className="grid gap-6 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Enrollment Trends</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ChartContainer config={chartConfig} className="w-full h-[250px]">
                                    <LineChart data={enrollmentData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                                        <YAxis tickLine={false} axisLine={false} fontSize={12} />
                                        <Tooltip content={<ChartTooltipContent />} />
                                        <Line type="monotone" dataKey="enrollments" stroke="hsl(var(--primary))" dot={false} />
                                    </LineChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Course Completion Rates</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ChartContainer config={chartConfig} className="w-full h-[250px]">
                                    <BarChart data={completionData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="course" tickLine={false} axisLine={false} fontSize={12} />
                                        <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `${value}%`}/>
                                        <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                                        <Bar dataKey="rate" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
                <TabsContent value="reports" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChartIcon className="h-6 w-6" />
                                Institution Reports
                            </CardTitle>
                            <CardDescription>Download detailed reports on various aspects of your institution.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                            {reports.map(report => (
                                <div key={report.title} className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="flex items-start gap-4">
                                        <report.icon className="h-6 w-6 text-muted-foreground mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{report.title}</h3>
                                            <p className="text-sm text-muted-foreground">{report.description}</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Download className="mr-2 h-4 w-4" />
                                        Download
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="activity" className="mt-4">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5" />
                                Recent Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-4">
                                {recentActivity.map((activity, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className="mt-1 flex-shrink-0 h-2.5 w-2.5 rounded-full bg-primary" />
                                        <div>
                                            <p className="text-sm">{activity.description}</p>
                                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
