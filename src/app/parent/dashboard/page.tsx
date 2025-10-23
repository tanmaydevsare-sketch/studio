
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, BookOpen, CheckCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';

const children = [
  { id: 'child-1', name: 'Alex Johnson', avatar: 'https://picsum.photos/seed/child1/100/100' },
  { id: 'child-2', name: 'Mia Garcia', avatar: 'https://picsum.photos/seed/child2/100/100' },
];

const progressData = {
    'child-1': {
        courses: [
            { name: 'Intro to Web Dev', progress: 90, grade: 'A-' },
            { name: 'Advanced JavaScript', progress: 60, grade: 'B' },
        ],
        stats: [
            { title: 'Courses Enrolled', value: '2', icon: BookOpen },
            { title: 'Avg. Grade', value: 'A-', icon: LineChart },
            { title: 'Courses Completed', value: '0', icon: CheckCircle },
        ],
        chartData: [
            { course: 'Web Dev', score: 92 },
            { course: 'Adv. JS', score: 85 },
        ]
    },
    'child-2': {
         courses: [
            { name: 'UX Design Fundamentals', progress: 40, grade: 'B+' },
        ],
         stats: [
            { title: 'Courses Enrolled', value: '1', icon: BookOpen },
            { title: 'Avg. Grade', value: 'B+', icon: LineChart },
            { title: 'Courses Completed', value: '0', icon: CheckCircle },
        ],
        chartData: [
            { course: 'UX Design', score: 88 },
        ]
    },
};

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
};

function ParentDashboardSkeleton() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Parent Dashboard</h2>
                    <p className="mt-2 text-muted-foreground">
                        Track your child's learning progress and performance.
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <Label htmlFor="child-select" className="text-sm font-medium">Viewing for:</Label>
                    <Skeleton className="h-10 w-[200px]" />
                </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
                <Card><CardHeader><Skeleton className="h-4 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-4 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-4 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card><CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader><CardContent><Skeleton className="h-48 w-full" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader><CardContent><Skeleton className="h-48 w-full" /></CardContent></Card>
            </div>
        </div>
    )
}

export default function ParentDashboardPage() {
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This runs only on the client, after hydration
    if (typeof window !== 'undefined') {
        const savedChildId = localStorage.getItem('selectedChildId') || 'child-1';
        setSelectedChildId(savedChildId);
        setIsLoading(false);
    }
  }, []);
  
  const handleChildChange = (childId: string) => {
      setSelectedChildId(childId);
      if (typeof window !== 'undefined') {
        localStorage.setItem('selectedChildId', childId);
      }
  }

  const selectedChild = children.find(c => c.id === selectedChildId);
  const childData = selectedChildId ? progressData[selectedChildId as keyof typeof progressData] : null;

  if (isLoading) {
      return <ParentDashboardSkeleton />;
  }

  if (!childData || !selectedChildId) {
      return (
           <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Parent Dashboard</h2>
                    <p className="mt-2 text-muted-foreground">
                    Track your child's learning progress and performance.
                    </p>
                </div>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>No Data Available</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Could not load data for the selected child.</p>
                </CardContent>
            </Card>
        </div>
      )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Parent Dashboard</h2>
            <p className="mt-2 text-muted-foreground">
            Track your child's learning progress and performance.
            </p>
        </div>
        <div className="flex items-center gap-4">
             <Label htmlFor="child-select" className="text-sm font-medium">Viewing for:</Label>
             <Select value={selectedChildId} onValueChange={handleChildChange}>
                <SelectTrigger id="child-select" className="w-[200px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {children.map(child => (
                        <SelectItem key={child.id} value={child.id}>
                            <div className="flex items-center gap-2">
                                 <Avatar className="h-6 w-6">
                                    <AvatarImage src={child.avatar} alt={child.name} />
                                    <AvatarFallback>{child.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {child.name}
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </div>
      
       <div className="grid gap-4 md:grid-cols-3">
         {childData.stats.map(stat => (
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Course Performance
                </CardTitle>
                <CardDescription>A detailed breakdown of {selectedChild?.name}'s progress.</CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Course</TableHead>
                            <TableHead className="w-[150px]">Progress</TableHead>
                            <TableHead className="text-right">Grade</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {childData.courses.map(c => (
                            <TableRow key={c.name}>
                                <TableCell className="font-medium">{c.name}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Progress value={c.progress} className="h-2 flex-1" />
                                        <span className="text-xs font-semibold">{c.progress}%</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right font-bold">{c.grade}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Scores by Course</CardTitle>
                    <CardDescription>Average scores for each course.</CardDescription>
                </CardHeader>
                <CardContent>
                     <ChartContainer config={chartConfig} className="w-full h-[200px]">
                        <BarChart data={childData.chartData} layout="vertical" margin={{ left: 10, right: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="score" domain={[0, 100]} tickFormatter={v => `${v}%`} />
                            <YAxis type="category" dataKey="course" width={60} tickLine={false} axisLine={false}/>
                            <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                            <Bar dataKey="score" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
      </div>

    </div>
  );
}
