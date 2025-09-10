'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Wand2, BookOpen, LayoutGrid, List, TableIcon } from 'lucide-react';
import { courses } from '@/lib/data';
import { CourseCard } from '@/components/course-card';
import { CourseListItem } from '@/components/course-list-item';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

type ViewType = 'grid' | 'list' | 'table';

export default function MyCoursesPage() {
  const [view, setView] = useState<ViewType>('list');

  const instructorCourses = courses.filter(c => c.instructor === 'Jane Doe' || c.instructor === 'John Smith');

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
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-6 w-6" />
              Your Course Catalog
            </CardTitle>
            <CardDescription>Manage your existing courses and their content.</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={view === 'list' ? 'default' : 'outline'} size="icon" onClick={() => setView('list')}>
              <List className="h-4 w-4" />
            </Button>
            <Button variant={view === 'grid' ? 'default' : 'outline'} size="icon" onClick={() => setView('grid')}>
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button variant={view === 'table' ? 'default' : 'outline'} size="icon" onClick={() => setView('table')}>
              <TableIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {view === 'list' && (
            <div className="space-y-4">
              {instructorCourses.map(course => (
                <CourseListItem key={course.id} course={course} />
              ))}
            </div>
          )}
          {view === 'grid' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {instructorCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
          {view === 'table' && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course Title</TableHead>
                  <TableHead>Modules</TableHead>
                  <TableHead>Lessons</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {instructorCourses.map(course => (
                  <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.title}</TableCell>
                    <TableCell>{course.modules.length}</TableCell>
                    <TableCell>{course.modules.reduce((acc, m) => acc + m.lessons.length, 0)}</TableCell>
                    <TableCell><Badge variant="secondary">{course.category}</Badge></TableCell>
                    <TableCell className="text-right">
                       <div className="flex gap-2 justify-end flex-shrink-0">
                          <Button variant="outline" size="sm">Edit Details</Button>
                          <Button size="sm">Manage Content</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
