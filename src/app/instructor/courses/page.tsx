

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Wand2, BookOpen, LayoutGrid, List, TableIcon, Edit, Users, BookCopy, ChevronsUpDown } from 'lucide-react';
import { courses as initialCourses } from '@/lib/data';
import type { Course } from '@/lib/types';
import { CourseCard } from '@/components/course-card';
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CourseEditor } from '@/components/course-editor';
import { GenerateIdeaDialog } from '@/components/generate-idea-dialog';
import Image from 'next/image';

type ViewType = 'list' | 'grid' | 'table';

export default function MyCoursesPage() {
  const [view, setView] = useState<ViewType>('list');
  const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [isGenerateDialogOpen, setGenerateDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [courses, setCourses] = useState<Course[]>(() => 
    initialCourses.filter(c => c.instructor === 'Jane Doe' || c.instructor === 'John Smith')
  );
  const router = useRouter();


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
            <Accordion type="single" collapsible className="w-full space-y-4">
                {courses.map(course => {
                  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
                  return (
                    <AccordionItem value={course.id} key={course.id} className="border rounded-lg bg-background">
                      <div className="flex items-center justify-between p-2 pr-4 hover:bg-accent/50 rounded-t-lg">
                        <AccordionTrigger className="flex-1 p-2 text-left hover:no-underline">
                            <div className="flex items-center gap-4">
                                <Image
                                    src={course.imageUrl}
                                    alt={course.title}
                                    width={120}
                                    height={68}
                                    className="rounded-md object-cover hidden md:block"
                                    data-ai-hint={course.imageHint}
                                />
                                <div className="flex-1">
                                    <Link
                                        href={`/courses/${course.id}`}
                                        className="font-semibold text-lg hover:underline"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {course.title}
                                    </Link>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                                        <span className="flex items-center gap-1.5"><BookCopy className="h-4 w-4" /> {course.modules.length} Modules</span>
                                        <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> {totalLessons} Lessons</span>
                                        <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> 123 Students</span>
                                    </div>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <div className="flex items-center gap-2 pl-4">
                            <Button onClick={() => handleManageCourse(course)}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Button>
                            <AccordionTrigger className="p-2 [&_svg]:h-5 [&_svg]:w-5">
                                <ChevronsUpDown />
                            </AccordionTrigger>
                        </div>
                      </div>
                      <AccordionContent>
                        <div className="p-4 border-t bg-muted/20 rounded-b-lg">
                          <h4 className="font-semibold text-base mb-2">Course Overview</h4>
                          <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
                          <h4 className="font-semibold text-base mb-2">Structure</h4>
                           <div className="space-y-2">
                            {course.modules.map(module => (
                              <div key={module.id}>
                                <p className="font-medium text-sm">{module.title}</p>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                  {module.lessons.map(lesson => (
                                    <li key={lesson.id} className="text-xs text-muted-foreground">{lesson.title}</li>
                                  ))}
                                  {module.lessons.length === 0 && <li className="text-xs text-muted-foreground">No lessons in this module.</li>}
                                </ul>
                              </div>
                            ))}
                            {course.modules.length === 0 && <p className="text-sm text-muted-foreground">No modules created yet.</p>}
                           </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  )
                })}
            </Accordion>
          )}
          {view === 'grid' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} onManage={() => handleManageCourse(course)} />
              ))}
            </div>
          )}
          {view === 'table' && (
             <Accordion type="single" collapsible>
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
                    <>
                      <TableRow key={course.id}>
                        <TableCell className="font-medium">
                          <Link href={`/courses/${course.id}`} className="hover:underline">{course.title}</Link>
                        </TableCell>
                        <TableCell>{course.modules.length}</TableCell>
                        <TableCell>{course.modules.reduce((acc, m) => acc + m.lessons.length, 0)}</TableCell>
                        <TableCell><Badge variant="secondary">{course.category}</Badge></TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end flex-shrink-0">
                            <Button size="sm" onClick={() => handleManageCourse(course)}>
                              <Edit className="mr-2 h-3 w-3" /> Edit
                            </Button>
                            <AccordionTrigger asChild>
                              <Button size="sm" variant="outline">
                                <ChevronsUpDown className="h-4 w-4" />
                              </Button>
                            </AccordionTrigger>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                         <TableCell colSpan={5} className="p-0">
                           <AccordionContent>
                              <div className="p-4 bg-muted/20">
                                <h4 className="font-semibold text-base mb-2">Course Overview</h4>
                                <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
                                <h4 className="font-semibold text-base mb-2">Structure</h4>
                                <div className="space-y-2">
                                  {course.modules.map(module => (
                                    <div key={module.id}>
                                      <p className="font-medium text-sm">{module.title}</p>
                                      <ul className="list-disc pl-5 mt-1 space-y-1">
                                        {module.lessons.map(lesson => (
                                          <li key={lesson.id} className="text-xs text-muted-foreground">{lesson.title}</li>
                                        ))}
                                        {module.lessons.length === 0 && <li className="text-xs text-muted-foreground">No lessons in this module.</li>}
                                      </ul>
                                    </div>
                                  ))}
                                  {course.modules.length === 0 && <p className="text-sm text-muted-foreground">No modules created yet.</p>}
                                </div>
                              </div>
                            </AccordionContent>
                         </TableCell>
                      </TableRow>
                     </>
                  ))}
                </TableBody>
              </Table>
            </Accordion>
          )}
        </CardContent>
      </Card>
      
      <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          handleCloseEditor();
        } else {
          setEditDialogOpen(true);
        }
      }}>
          <DialogContent className="max-w-7xl h-[95vh]">
              <DialogHeader>
                <DialogTitle>Course Editor: {selectedCourse?.title}</DialogTitle>
              </DialogHeader>
              {selectedCourse && <CourseEditor course={selectedCourse} onSave={handleSaveCourse} onClose={handleCloseEditor} />}
          </DialogContent>
      </Dialog>

      <GenerateIdeaDialog 
        open={isGenerateDialogOpen}
        onOpenChange={setGenerateDialogOpen}
        onCourseGenerated={handleCourseGenerated}
      />
    </div>
  );
}
