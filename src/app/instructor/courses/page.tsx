import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Wand2, BookOpen } from 'lucide-react';
import { courses } from '@/lib/data';

export default function MyCoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Courses</h2>
        <p className="mt-2 text-muted-foreground">
          The primary area for all course and content management.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col items-center justify-center text-center p-6">
            <CardHeader>
                <div className="flex justify-center mb-4">
                    <PlusCircle className="h-10 w-10 text-primary" />
                </div>
                <CardTitle>Create New Course</CardTitle>
                <CardDescription>Build a course from scratch with full control over content and structure.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/create">Start Building</Link>
                </Button>
            </CardContent>
        </Card>
        <Card className="flex flex-col items-center justify-center text-center p-6">
            <CardHeader>
                 <div className="flex justify-center mb-4">
                    <Wand2 className="h-10 w-10 text-primary" />
                </div>
                <CardTitle>AI Course Generator</CardTitle>
                <CardDescription>Generate a course outline, title, and description instantly from a topic.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Button asChild>
                    <Link href="/create">Generate with AI</Link>
                </Button>
            </CardContent>
        </Card>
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
