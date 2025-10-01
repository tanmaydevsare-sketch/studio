
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, Users, BookOpen, CheckCircle, BarChart as BarChartIcon } from 'lucide-react';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, Line, LineChart as RechartsLineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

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

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Analytics</h2>
        <p className="mt-2 text-muted-foreground">
          Track course performance and user engagement.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1,050</div>
                    <p className="text-xs text-muted-foreground">+5% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">58</div>
                     <p className="text-xs text-muted-foreground">+2 since last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. Completion</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">82%</div>
                     <p className="text-xs text-muted-foreground">+1.2% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Enrollments</CardTitle>
                    <BarChartIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">12,890</div>
                     <p className="text-xs text-muted-foreground">Lifetime</p>
                </CardContent>
            </Card>
       </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Enrollment Trends</CardTitle>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={chartConfig} className="w-full h-[250px]">
                     <RechartsLineChart data={enrollmentData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} fontSize={12} />
                        <Tooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="enrollments" stroke="hsl(var(--primary))" dot={false} />
                    </RechartsLineChart>
                </ChartContainer>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle>Course Completion Rates</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="w-full h-[250px]">
                    <RechartsBarChart data={completionData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="course" tickLine={false} axisLine={false} fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `${value}%`}/>
                        <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="rate" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </RechartsBarChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
