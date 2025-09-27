
import { CourseCard } from '@/components/course-card';
import { courses } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function CoursesPage() {
  return (
    <div className="space-y-8">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Explore Courses</h2>
            <p className="mt-2 text-muted-foreground">
                Find your next learning adventure from our curated catalog.
            </p>
        </div>
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for courses..." className="pl-10" />
        </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
