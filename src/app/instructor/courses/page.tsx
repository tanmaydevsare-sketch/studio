
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Wand2, BookOpen, LayoutGrid, List, TableIcon, Edit } from 'lucide-react';
import { courses as initialCourses } from '@/lib/data';
import type { Course } from '@/lib/types';
import { CourseCard } from '@/components/course-card';
import { CourseListItem } from '@/components/course-list-item';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CourseEditor } from '@/components/course-editor';
import { GenerateIdeaDialog } from '@/components/generate-idea-dialog';

type ViewType = 'list' | 'grid' | 'table';

export default function MyCoursesPage() {
  const [view, setView] = useState<ViewType>('list');
  const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [isGenerateDialogOpen, setGenerateDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);
  const router = useRouter();

  useEffect(() => {
    setCourses(initialCourses.filter(c => c.instructor === 'Jane Doe' || c.instructor === 'John Smith'));
  }, []);

  const handleCreateCourse = (title?: string) => {
    const courseTitle = title || newCourseTitle;
    if (!courseTitle.trim()) {
        alert("Title is required. Please enter a title for your new course.");
        return;
    }

    const newCourseId = `new-${courseTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}-${Date.now()}`;
    const newCourse: Course = {
        id: newCourseId,
        title: courseTitle,
        description: 'Start building your new course by adding a description and creating modules and lessons.',
        category: 'Uncategorized',
        instructor: 'Jane Doe', // Assuming the logged in user
        imageUrl: `https://picsum.photos/seed/${newCourseId}/600/400`,
        imageHint: 'abstract illustration',
        modules: [],
    };
    
    setCourses(prev => [...prev, newCourse]);
    setNewCourseTitle('');
    setCreateDialogOpen(false);
    handleManageCourse(newCourse);
  }

  const handleManageCourse = (course: Course) => {
    setSelectedCourse(course);
    setEditDialogOpen(true);
  }
  
  const handleSaveCourse = (updatedCourse: Course) => {
      setCourses(currentCourses => currentCourses.map(c => c.id === updatedCourse.id ? updatedCourse : c));
      setEditDialogOpen(false);
      setSelectedCourse(null);
  }
  
  const handleCloseEditor = () => {
    setEditDialogOpen(false);
    setSelectedCourse(null);
  }

  const handleCourseGenerated = (generatedCourse: Course) => {
    setCourses(prev => [...prev, generatedCourse]);
    setGenerateDialogOpen(false);
    handleManageCourse(generatedCourse);
  }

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
             <Button onClick={() => setGenerateDialogOpen(true)}>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate with AI
            </Button>
            <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                    <Button variant="secondary">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Course
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create a New Course</DialogTitle>
                        <DialogDescription>
                            Give your new course a title to get started. You can change this and other details later.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="course-title" className="text-right">
                                Title
                            </Label>
                            <Input
                                id="course-title"
                                value={newCourseTitle}
                                onChange={(e) => setNewCourseTitle(e.target.value)}
                                className="col-span-3"
                                placeholder="e.g., Mastering Next.js"
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateCourse()}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => handleCreateCourse()}>Create and Edit Course</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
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
              {courses.map(course => (
                <CourseListItem key={course.id} course={course} onManage={() => handleManageCourse(course)} />
              ))}
            </div>
          )}
          {view === 'grid' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} onManage={() => handleManageCourse(course)} />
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
                {courses.map(course => (
                  <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.title}</TableCell>
                    <TableCell>{course.modules.length}</TableCell>
                    <TableCell>{course.modules.reduce((acc, m) => acc + m.lessons.length, 0)}</TableCell>
                    <TableCell><Badge variant="secondary">{course.category}</Badge></TableCell>
                    <TableCell className="text-right">
                       <div className="flex gap-2 justify-end flex-shrink-0">
                          <Button variant="outline" size="sm" onClick={() => router.push(`/courses/${course.id}`)}>Details</Button>
                          <Button size="sm" onClick={() => handleManageCourse(course)}>
                               <Edit className="mr-2 h-3 w-3" /> Manage
                          </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      
      {selectedCourse && (
        <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
          if (!open) {
            handleCloseEditor();
          } else {
            setEditDialogOpen(true);
          }
        }}>
            <DialogContent className="max-w-7xl h-[90vh]">
                <CourseEditor course={selectedCourse} onSave={handleSaveCourse} onClose={handleCloseEditor} />
            </DialogContent>
        </Dialog>
      )}

      <GenerateIdeaDialog 
        open={isGenerateDialogOpen}
        onOpenChange={setGenerateDialogOpen}
        onCourseGenerated={handleCourseGenerated}
      />
    </div>
  );
}
