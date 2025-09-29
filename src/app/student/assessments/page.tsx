
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit, Check, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { assessments, courses, userProgress } from '@/lib/data';
import type { Assessment } from '@/lib/types';

export default function MyAssessmentsPage() {
  const studentCourseIds = userProgress.map(p => p.courseId);
  const studentAssessments = assessments.filter(a => studentCourseIds.includes(a.courseId));

  const upcomingAssessments = studentAssessments.filter(a => a.status === 'upcoming');
  const pastDueAssessments = studentAssessments.filter(a => a.status === 'past-due');
  const completedAssessments = studentAssessments.filter(a => a.status === 'completed');
  
  const getCourseTitle = (courseId: string) => {
    return courses.find(c => c.id === courseId)?.title || 'Unknown Course';
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Examinations</h2>
        <p className="mt-2 text-muted-foreground">
          View and complete your assignments and quizzes.
        </p>
      </div>

       <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">
                <Edit className="mr-2 h-4 w-4" />
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="past-due">
                 <AlertTriangle className="mr-2 h-4 w-4" />
                 Past Due
              </TabsTrigger>
              <TabsTrigger value="completed">
                <Check className="mr-2 h-4 w-4" />
                Completed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Examinations</CardTitle>
                        <CardDescription>These examinations are due soon. Plan your time accordingly.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {upcomingAssessments.map((item, i) => (
                             <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        <span className="italic">{getCourseTitle(item.courseId)}</span> | Due: <span className="font-medium">{item.dueDate}</span>
                                    </p>
                                </div>
                                <Button>Start Examination</Button>
                            </div>
                        ))}
                         {upcomingAssessments.length === 0 && <p className="text-center py-10 text-muted-foreground">No upcoming examinations.</p>}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="past-due" className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Past Due Examinations</CardTitle>
                        <CardDescription>These examinations are past their due date. Late submission policies may apply.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {pastDueAssessments.map((item, i) => (
                             <div key={i} className="border border-destructive/50 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        <span className="italic">{getCourseTitle(item.courseId)}</span> | Due: <span className="font-medium text-destructive">{item.dueDate}</span>
                                    </p>
                                </div>
                                <Button variant="destructive">Submit Late</Button>
                            </div>
                        ))}
                        {pastDueAssessments.length === 0 && <p className="text-center py-10 text-muted-foreground">No past due examinations.</p>}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="completed" className="mt-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Completed Examinations</CardTitle>
                        <CardDescription>Review your submissions and the feedback you've received.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {completedAssessments.map((item, i) => (
                            <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        <span className="italic">{getCourseTitle(item.courseId)}</span> | Submitted: <span className="font-medium">{item.submittedDate}</span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-xs text-muted-foreground">Grade</p>
                                        <p className="text-xl font-bold">{item.grade}</p>
                                    </div>
                                    <Button variant="outline">Review</Button>
                                </div>
                            </div>
                        ))}
                        {completedAssessments.length === 0 && <p className="text-center py-10 text-muted-foreground">No completed examinations yet.</p>}
                    </CardContent>
                </Card>
            </TabsContent>
       </Tabs>
    </div>
  );
}
