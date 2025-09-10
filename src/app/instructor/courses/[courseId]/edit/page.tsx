
'use client';

import { useParams } from 'next/navigation';
import { courses as initialCourses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Book, Settings, Trash2, Award, Gamepad2 } from 'lucide-react';
import { CourseBuilder } from '@/components/course-builder';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Course, Lesson, Module } from '@/lib/types';
import { useEffect, useState } from 'react';
import { LessonPreview } from '@/components/lesson-preview';

export default function CourseEditPage() {
    const params = useParams();
    const courseId = params.courseId as string;
    const [course, setCourse] = useState<Course | null>(null);
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

    useEffect(() => {
        const newCourseData = sessionStorage.getItem('newly-created-course');
        if (newCourseData) {
            const newCourse = JSON.parse(newCourseData);
            if (newCourse.id === courseId) {
                setCourse(newCourse);
                sessionStorage.removeItem('newly-created-course');
                return;
            }
        }
        const existingCourse = initialCourses.find(c => c.id === courseId);
        if (existingCourse) {
            setCourse(existingCourse);
        }

    }, [courseId]);

    const handleSelectLesson = (lesson: Lesson) => {
        setSelectedLesson(lesson);
    }


    if (!course) {
        return <div>Loading course...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                     <Link href="/instructor/courses" className="text-sm text-primary hover:underline flex items-center gap-1 mb-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to My Courses
                    </Link>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">{course.title}</h2>
                    <p className="mt-1 text-muted-foreground">
                        Use the tabs below to build and configure your course.
                    </p>
                </div>
                <Button>Publish</Button>
            </div>

            <Tabs defaultValue="structure" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="setup">
                        <Settings className="mr-2 h-4 w-4" />
                        Course Setup
                    </TabsTrigger>
                    <TabsTrigger value="structure">
                        <Book className="mr-2 h-4 w-4" />
                        Structure & Content
                    </TabsTrigger>
                     <TabsTrigger value="gamification">
                       <Link href={`/instructor/courses/${courseId}/gamification`} className="flex items-center">
                        <Gamepad2 className="mr-2 h-4 w-4" />
                        Gamification
                       </Link>
                    </TabsTrigger>
                     <TabsTrigger value="settings">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Danger Zone
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="setup" className="py-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>General Information</CardTitle>
                            <CardDescription>Update the basic details of your course.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="course-title">Course Title</Label>
                                <Input id="course-title" defaultValue={course.title} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="course-description">Course Description</Label>
                                <Textarea id="course-description" className="min-h-[120px]" defaultValue={course.description} />
                            </div>
                            <Button>Save Changes</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="structure" className="py-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                             <CourseBuilder course={course} onSelectLesson={handleSelectLesson} />
                        </div>
                        <div className="hidden lg:block">
                            <LessonPreview lesson={selectedLesson} />
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="settings" className="py-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Danger Zone</CardTitle>
                            <CardDescription>Manage destructive actions for this course.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold">Delete this course</p>
                                <p className="text-sm text-muted-foreground">Once you delete a course, there is no going back. Please be certain.</p>
                            </div>
                            <Button variant="destructive">Delete Course</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
