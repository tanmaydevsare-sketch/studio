

'use client';

import { useParams, usePathname } from 'next/navigation';
import { courses as initialCourses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Book, Settings, Gamepad2 } from 'lucide-react';
import { CourseBuilder } from '@/components/course-builder';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Course, Lesson } from '@/lib/types';
import { useEffect, useState } from 'react';
import { LessonPreview } from '@/components/lesson-preview';
import { CourseSetup } from '@/components/course-setup';

export default function CourseEditPage() {
    const params = useParams();
    const pathname = usePathname();
    const courseId = params.courseId as string;
    const [course, setCourse] = useState<Course | null>(null);
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

    useEffect(() => {
        let courseData: Course | undefined;
        try {
          const newCourseData = sessionStorage.getItem('newly-created-course');
          if (newCourseData) {
              const newCourse: Course = JSON.parse(newCourseData);
              if (newCourse.id === courseId) {
                  courseData = newCourse;
              }
          }
        } catch (e) {
          console.error("Could not parse course data from session storage", e);
        }
        
        if (!courseData) {
            courseData = initialCourses.find(c => c.id === courseId);
        }
        
        if (courseData) {
            setCourse(courseData);
        }
        

    }, [courseId]);

    const handleSelectLesson = (lesson: Lesson) => {
        setSelectedLesson(lesson);
    }
    
    const getCurrentTab = () => {
        if (pathname?.includes('/gamification')) return 'gamification';
        if (pathname?.includes('/structure')) return 'structure';
        return 'setup';
    }


    if (!course) {
        return <div>Loading course details...</div>;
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
                <Button>Publish Course</Button>
            </div>

            <Tabs value={getCurrentTab()} className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="setup" asChild>
                        <Link href={`/instructor/courses/${courseId}/edit`}>
                            <Settings className="mr-2 h-4 w-4" />
                            Course Setup
                        </Link>
                    </TabsTrigger>
                    <TabsTrigger value="structure" asChild>
                        <Link href={`/instructor/courses/${courseId}/edit/structure`}>
                            <Book className="mr-2 h-4 w-4" />
                            Structure & Content
                        </Link>
                    </TabsTrigger>
                     <TabsTrigger value="gamification" asChild>
                       <Link href={`/instructor/courses/${courseId}/gamification`}>
                            <Gamepad2 className="mr-2 h-4 w-4" />
                            Gamification
                       </Link>
                    </TabsTrigger>
                     <TabsTrigger value="settings" disabled>
                        <Settings className="mr-2 h-4 w-4" />
                        Danger Zone
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="setup" className="py-6">
                    <CourseSetup course={course} setCourse={setCourse} />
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
            </Tabs>
        </div>
    )
}
