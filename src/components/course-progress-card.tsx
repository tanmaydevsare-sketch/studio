import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Course, UserCourseProgress } from '@/lib/types';
import { Button } from './ui/button';
import { BookOpen } from 'lucide-react';

type CourseWithProgress = Course & UserCourseProgress;

interface CourseProgressCardProps {
  course: CourseWithProgress;
}

export function CourseProgressCard({ course }: CourseProgressCardProps) {
  const progressPercentage = (course.totalLessons > 0) 
    ? Math.round((course.completedLessons.length / course.totalLessons) * 100)
    : 0;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform transform-gpu hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover"
            data-ai-hint={course.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg leading-tight font-heading mb-2">{course.title}</CardTitle>
        <p className="text-sm text-muted-foreground">By {course.instructor}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex-col items-start gap-2">
        <div className="w-full">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-muted-foreground">Progress</span>
            <span className="text-xs font-semibold">{progressPercentage}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
        <Button asChild size="sm" className="w-full mt-2">
            <Link href={`/courses/${course.id}`}>
                <BookOpen className="mr-2 h-4 w-4" /> Continue Learning
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
