import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Wand2, BookOpen } from 'lucide-react';
import { courses } from '@/lib/data';

export default function MyCoursesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Courses</h2>
            <p className="mt-2 text-muted-foreground">
              The primary area for all course and content management.
            </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
            <Button asChild>
                <Link href="/create">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Start Building
                </Link>
            </Button>
            <Button asChild variant="secondary">
                 <Link href="/create">
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate with AI
                </Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            Your Course Catalog
          </CardTitle>
          <CardDescription>Manage your existing courses and their content.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {courses.filter(c => c.instructor === 'Jane Doe' || c.instructor === 'John Smith').map(course => (
              <div key={course.id} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">{course.modules.length} modules, {course.modules.reduce((acc, m) => acc + m.lessons.length, 0)} lessons</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                    <Button variant="outline">Edit Details</Button>
                    <Button>Manage Content</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
