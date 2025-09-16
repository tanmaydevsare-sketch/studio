

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { Course } from '@/lib/types';
import { Badge } from './ui/badge';
import { Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CourseListItemProps {
  course: Course;
  onManage?: () => void;
}

export function CourseListItem({ course, onManage }: CourseListItemProps) {
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const router = useRouter();

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/courses/${course.id}`);
  };
  
  const handleManageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onManage) {
        onManage();
    }
  };

  return (
    <div className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-accent/50 transition-colors cursor-pointer" onClick={handleManageClick}>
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
          <Button variant="outline" onClick={handleDetailsClick}>Details</Button>
          {onManage && (
            <Button onClick={handleManageClick}>
                <Edit className="mr-2 h-4 w-4" /> Manage Content
            </Button>
          )}
      </div>
    </div>
  );
}
