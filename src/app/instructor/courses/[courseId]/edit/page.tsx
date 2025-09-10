
'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { courses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, PlusCircle, GripVertical, Edit, Trash2, Video, FileText, HelpCircle, Bot, List, Puzzle, MousePointerClick, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Lesson, Module } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const lessonTypeIcons: Record<Lesson['type'], React.ElementType> = {
    video: Video,
    text: FileText,
    quiz: HelpCircle,
    roleplay: Bot,
};

// Mocking more complex lesson types for UI
const extendedLessonTypeIcons = {
    ...lessonTypeIcons,
    mcq: List,
    drag_drop: Puzzle,
    interactive_scenario: MousePointerClick,
    flashcards: Layers,
};


export default function CourseEditPage() {
    const params = useParams();
    const courseId = params.courseId as string;
    const course = courses.find(c => c.id === courseId);
    
    // Using state to manage modules for a dynamic UI
    const [modules, setModules] = useState<Module[]>(course?.modules || []);

    if (!course) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                     <Link href="/instructor/courses" className="text-sm text-primary hover:underline flex items-center gap-1 mb-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to My Courses
                    </Link>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Course Builder: {course.title}</h2>
                    <p className="mt-1 text-muted-foreground">
                        Drag and drop modules and lessons to structure your course.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Settings</Button>
                    <Button>Publish</Button>
                </div>
            </div>

            <div className="space-y-4">
                {modules.map((module, index) => (
                    <Card key={module.id} className="bg-muted/30">
                        <CardHeader className="flex flex-row items-center gap-4 p-4">
                           <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                           <div className="flex-1">
                             <h3 className="text-lg font-semibold">{module.title}</h3>
                           </div>
                           <div className="flex items-center gap-2">
                               <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                               <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" /></Button>
                               <Button variant="secondary" size="sm">
                                   <PlusCircle className="mr-2 h-4 w-4" />
                                   Add Lesson
                               </Button>
                           </div>
                        </CardHeader>
                        <CardContent className="pl-12 pr-4 pb-4">
                           <div className="space-y-3">
                                {module.lessons.length > 0 ? module.lessons.map(lesson => {
                                   const Icon = lessonTypeIcons[lesson.type] || FileText;
                                   return (
                                     <div key={lesson.id} className="flex items-center gap-4 p-3 rounded-md border bg-background">
                                         <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                         <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                                         <span className="flex-1 font-medium">{lesson.title}</span>
                                         <Badge variant="outline" className="hidden sm:inline-flex">{lesson.type}</Badge>
                                         <span className="text-sm text-muted-foreground hidden md:inline-block">{lesson.duration} min</span>
                                         <div className="flex items-center gap-1">
                                            <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" /></Button>
                                         </div>
                                     </div>
                                   )
                                }) : (
                                    <div className="text-center py-4">
                                        <p className="text-muted-foreground text-sm">This module has no lessons.</p>
                                    </div>
                                )}
                           </div>
                        </CardContent>
                    </Card>
                ))}

                <Button variant="outline" size="lg" className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Module
                </Button>
            </div>
        </div>
    )
}
