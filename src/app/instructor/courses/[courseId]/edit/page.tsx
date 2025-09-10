
'use client';

import { notFound, useParams } from 'next/navigation';
import { courses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Settings } from 'lucide-react';
import { CourseBuilder } from '@/components/course-builder';

export default function CourseEditPage() {
    const params = useParams();
    const courseId = params.courseId as string;
    const course = courses.find(c => c.id === courseId);

    if (!course) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                     <Link href="/instructor/courses" className="text-sm text-primary hover:underline flex items-center gap-1 mb-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to My Courses
                    </Link>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Course Builder: {course.title}</h2>
                    <p className="mt-1 text-muted-foreground">
                        Drag and drop modules and lessons to structure your course.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" asChild>
                        <Link href={`/instructor/courses/${course.id}/settings`}>
                           <Settings className="mr-2 h-4 w-4" />
                           Settings
                        </Link>
                    </Button>
                    <Button>Publish</Button>
                </div>
            </div>

            <CourseBuilder course={course} />
        </div>
    )
}
