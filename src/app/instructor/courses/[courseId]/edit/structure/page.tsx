
'use client';

import { CourseBuilder } from '@/components/course-builder';
import { LessonPreview } from '@/components/lesson-preview';
import type { Course, Lesson } from '@/lib/types';
import { useState } from 'react';

interface CourseStructurePageProps {
  course: Course;
}

export default function CourseStructurePage({ course }: CourseStructurePageProps) {
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

    const handleSelectLesson = (lesson: Lesson) => {
        setSelectedLesson(lesson);
    }
    
    if (!course) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                 <CourseBuilder course={course} onSelectLesson={handleSelectLesson} />
            </div>
            <div className="hidden lg:block">
                <LessonPreview lesson={selectedLesson} />
            </div>
        </div>
    );
}
