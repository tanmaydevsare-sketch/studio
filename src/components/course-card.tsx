
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/types';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CourseCardProps {
  course: Course;
  onManage?: () => void;
}

export function CourseCard({ course, onManage }: CourseCardProps) {
  const router = useRouter();

  const getHref = () => {
    return onManage ? `#/` : `/courses/${course.id}`;
  }

  const handleClick = (e: React.MouseEvent) => {
    if (onManage) {
      e.preventDefault();
      onManage();
    } else {
      router.push(`/courses/${course.id}`);
    }
  };

  return (
    <Link href={getHref()} onClick={handleClick} className="group block h-full cursor-pointer">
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
            <Badge variant="secondary" className="mb-2">{course.category}</Badge>
            <CardTitle className="text-lg leading-tight font-heading">{course.title}</CardTitle>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{course.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="flex items-center justify-between w-full text-sm font-semibold text-primary">
            <span>{onManage ? 'Manage Course' : 'View Details'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
