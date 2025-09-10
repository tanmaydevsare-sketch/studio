
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { Course } from '@/lib/types';
import { Badge } from './ui/badge';
import { Edit } from 'lucide-react';

interface CourseListItemProps {
  course: Course;
}

export function CourseListItem({ course }: CourseListItemProps) {
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-4 flex-grow">
        <Image
            src={course.imageUrl}
            alt={course.title}
            width={120}
            height={67}
            className="rounded-md object-cover hidden md:block"
            data-ai-hint={course.imageHint}
        />
        <div className="flex-grow">
          <h3 className="font-semibold text-lg">{course.title}</h3>
          <p className="text-sm text-muted-foreground">{course.modules.length} modules, {totalLessons} lessons</p>
          <Badge variant="secondary" className="mt-2">{course.category}</Badge>
        </div>
      </div>
      <div className="flex gap-2 flex-shrink-0">
          <Button variant="outline">Details</Button>
          <Button asChild>
            <Link href={`/instructor/courses/${course.id}/edit`}>
                <Edit className="mr-2 h-4 w-4" /> Manage Content
            </Link>
          </Button>
      </div>
    </div>
  );
}
