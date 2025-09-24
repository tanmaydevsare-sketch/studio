
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/types';
import { Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';

interface CourseCardProps {
  course: Course;
  onManage?: () => void;
}

export function CourseCard({ course, onManage }: CourseCardProps) {
  const router = useRouter();

  const handleCardClick = (e: React.MouseEvent) => {
    // If there's no manage function, the whole card is a link.
    if (!onManage) {
        router.push(`/courses/${course.id}`);
    }
  };
  
  const handleTitleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click if title is clicked
    router.push(`/courses/${course.id}`);
  };

  return (
    <Card 
        onClick={handleCardClick} 
        className={`flex flex-col h-full overflow-hidden transition-shadow hover:shadow-xl ${!onManage ? 'cursor-pointer' : ''}`}
    >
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
             <a onClick={handleTitleClick} className="cursor-pointer">
                <CardTitle className="text-lg leading-tight font-heading hover:underline">{course.title}</CardTitle>
            </a>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{course.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          {onManage ? (
              <Button onClick={(e) => {e.stopPropagation(); onManage();}} className="w-full">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Course
              </Button>
          ) : (
             <p className="text-sm text-muted-foreground">By {course.instructor}</p>
          )}
        </CardFooter>
      </Card>
  );
}
