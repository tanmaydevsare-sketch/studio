
'use client';

import type { Course } from '@/lib/types';
import { CourseSetup } from '@/components/course-setup';
import { Dispatch, SetStateAction } from 'react';

interface CourseEditPageProps {
  course: Course;
  setCourse: Dispatch<SetStateAction<Course | null>>;
}

export default function CourseEditPage({ course, setCourse }: CourseEditPageProps) {
    if (!course) {
        return null;
    }
    return <CourseSetup course={course} setCourse={setCourse} />;
}
