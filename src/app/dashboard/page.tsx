
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CourseProgressCard } from '@/components/course-progress-card';
import { courses, userProgress } from '@/lib/data';
import type { Course, UserCourseProgress } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    setRole(userRole);
    if (userRole === 'Instructor' || userRole === 'Independent Instructor') {
      router.replace('/instructor/dashboard');
    } else if (userRole === 'Student') {
      router.replace('/student/dashboard');
    } else {
      setLoading(false);
    }
  }, [router]);

  const userCourses = userProgress.map(progress => {
    const course = courses.find(c => c.id === progress.courseId);
    return { ...course, ...progress };
  }).filter(item => item.title);

  if (loading || role === 'Instructor' || role === 'Independent Instructor' || role === 'Student') {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Learning</h2>
        <p className="mt-2 text-muted-foreground">
          Continue your learning journey and track your progress.
        </p>
      </div>

      {userCourses.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {userCourses.map(course => (
            <CourseProgressCard key={course.id} course={course as Course & UserCourseProgress} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-xl font-semibold">You're not enrolled in any courses yet.</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                Explore our course catalog to get started.
            </p>
            <Button asChild className="mt-4">
                <Link href="/courses">
                    Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
