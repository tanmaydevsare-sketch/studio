
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Wand2, BookOpen, LayoutGrid, List, TableIcon, Video, FileText, HelpCircle, Puzzle, MousePointerClick, Zap, Layers, Bot, Edit } from 'lucide-react';
import { courses } from '@/lib/data';
import { CourseCard } from '@/components/course-card';
import { CourseListItem } from '@/components/course-list-item';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"
import { ScrollArea } from '@/components/ui/scroll-area';

type ViewType = 'list' | 'grid' | 'table';

const lessonTypes = [
    { icon: Video, title: 'Video Lessons', description: 'Upload your own videos or link to external services to deliver a classic classroom-style experience.' },
    { icon: FileText, title: 'Document/Text Lessons', description: 'Perfect for articles, detailed explanations, transcripts, or tutorials with rich text formatting and code blocks.' },
    { icon: HelpCircle, title: 'Quizzes', description: 'A general container for assessments, leading to a more complex quiz builder.' },
    { icon: List, title: 'Multiple Choice Questions (MCQ)', description: 'Create questions with several options and designate the correct answer for automated grading.' },
    { icon: Puzzle, title: 'Drag & Drop Activities', description: 'An interactive way to test matching concepts, like connecting terms to their definitions.' },
    { icon: MousePointerClick, title: 'Interactive Scenarios', description: 'Present real-world situations where students make choices and receive immediate feedback on the consequences.' },
    { icon: Layers, title: 'Flashcards', description: 'A simple and effective tool for memorization with a term on one side and its definition on the other.' },
    { icon: Bot, title: 'AI Chat Roleplay', description: 'Set up simulated conversations with an AI bot to train students in specific skills like customer support or negotiations.' },
];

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
             <Dialog>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Start Building
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-heading">The Academix Course Builder</DialogTitle>
                        <DialogDescription>
                            An overview of the tools at your disposal to create engaging learning experiences.
                        </DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="max-h-[70vh]">
                        <div className="pr-6 space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold font-heading mb-2">Foundational Building Blocks</h3>
                                <p className="text-muted-foreground mb-4">These are the foundational pieces for organizing your course.</p>
                                <ul className="space-y-3 list-disc list-inside">
                                    <li><span className="font-semibold">Modules:</span> The main sections or chapters of your course (e.g., "Week 1: Introduction").</li>
                                    <li><span className="font-semibold">Lessons:</span> The individual content pieces within each module, which can be any of the types below.</li>
                                    <li><span className="font-semibold">Drag-and-Drop Interface:</span> The entire structure is fluid. You can drag and drop modules and lessons to reorder the course flow at any time.</li>
                                </ul>
                            </div>

                            <div className="border-t pt-6">
                                <h3 className="text-lg font-semibold font-heading mb-2">Interactive Lesson Types</h3>
                                <p className="text-muted-foreground mb-4">This is where the course builder truly shines. Mix and match these types to keep learners engaged.</p>
                                <div className="space-y-4">
                                    {lessonTypes.map(lt => {
                                        const Icon = lt.icon;
                                        return (
                                            <div key={lt.title} className="flex items-start gap-4">
                                                <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                                <div>
                                                    <h4 className="font-semibold">{lt.title}</h4>
                                                    <p className="text-sm text-muted-foreground">{lt.description}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </DialogContent>
            </Dialog>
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
                          <Button variant="outline" size="sm">Details</Button>
                          <Button asChild size="sm">
                            <Link href={`/instructor/courses/${course.id}/edit`}>
                               <Edit className="mr-2 h-3 w-3" /> Manage
                            </Link>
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
    </div>
  );
}
