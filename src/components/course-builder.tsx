
'use client';

import { useState } from 'react';
import type { Course, Module, Lesson } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, GripVertical, Edit, Trash2, Video, FileText, HelpCircle, Bot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const lessonTypeIcons: Record<Lesson['type'], React.ElementType> = {
    video: Video,
    text: FileText,
    quiz: HelpCircle,
    roleplay: Bot,
};

interface CourseBuilderProps {
    course: Course;
}

export function CourseBuilder({ course }: CourseBuilderProps) {
    const [modules, setModules] = useState<Module[]>(course.modules);

    // In a real application, these functions would make API calls to update the database.
    // For now, they just manipulate local state.

    const handleAddModule = () => {
        const newModule: Module = {
            id: `module-${Date.now()}`,
            title: `New Module ${modules.length + 1}`,
            lessons: [],
        };
        setModules([...modules, newModule]);
    };

    const handleAddLesson = (moduleId: string) => {
        const newLesson: Lesson = {
            id: `lesson-${Date.now()}`,
            title: 'New Lesson',
            duration: 10,
            type: 'video',
            content: '',
        };
        const updatedModules = modules.map(module => {
            if (module.id === moduleId) {
                return { ...module, lessons: [...module.lessons, newLesson] };
            }
            return module;
        });
        setModules(updatedModules);
    };

    return (
        <div className="space-y-4">
            {modules.map((module) => (
                <Card key={module.id} className="bg-muted/30">
                    <CardHeader className="flex flex-row items-center gap-4 p-4">
                       <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                       <div className="flex-1">
                         <h3 className="text-lg font-semibold">{module.title}</h3>
                       </div>
                       <div className="flex items-center gap-2">
                           <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                           <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" /></Button>
                           <Button variant="secondary" size="sm" onClick={() => handleAddLesson(module.id)}>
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

            <Button variant="outline" size="lg" className="w-full" onClick={handleAddModule}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Module
            </Button>
        </div>
    );
}
