

'use client';

import type { Course, Module, Lesson } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, GripVertical, Edit, Trash2, Video, FileText, Bot, Check, X, FileQuestion, BrainCircuit, Layers, BookCopy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useState } from 'react';

const lessonTypes: { type: Lesson['type']; label: string; icon: React.ElementType }[] = [
    { type: 'video', label: 'Video', icon: Video },
    { type: 'text', label: 'Text', icon: FileText },
    { type: 'quiz', label: 'Quiz', icon: FileQuestion },
    { type: 'scenario', label: 'Interactive Scenario', icon: BrainCircuit },
    { type: 'roleplay', label: 'AI Chat Roleplay', icon: Bot },
    { type: 'flashcard', label: 'Flashcards', icon: BookCopy },
    { type: 'drag-and-drop', label: 'Drag & Drop Activity', icon: Layers },
];

const getLessonTypeDetails = (type: Lesson['type']) => {
    return lessonTypes.find(t => t.type === type) || { type: 'text', label: 'Text', icon: FileText };
}

interface CourseBuilderProps {
    course: Course;
    onSelectLesson: (lesson: Lesson) => void;
}

export function CourseBuilder({ course, onSelectLesson }: CourseBuilderProps) {
    const [modules, setModules] = useState<Module[]>(course.modules);
    const [editingModuleId, setEditingModuleId] = useState<string | null>(null);
    const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
    const [editingValue, setEditingValue] = useState('');

    const onModulesChange = (newModules: Module[]) => {
        setModules(newModules);
        course.modules = newModules; // This is a bit of a hack, but it works for now.
    }

    const handleAddModule = () => {
        const newModule: Module = {
            id: `module-${Date.now()}`,
            title: `New Module ${modules.length + 1}`,
            lessons: [],
        };
        onModulesChange([...modules, newModule]);
    };
    
    const handleDeleteModule = (moduleId: string) => {
        onModulesChange(modules.filter(m => m.id !== moduleId));
    };

    const handleAddLesson = (moduleId: string, type: Lesson['type']) => {
        const lessonDetails = getLessonTypeDetails(type);
        const newLesson: Lesson = {
            id: `lesson-${Date.now()}`,
            title: `New ${lessonDetails.label} Lesson`,
            duration: 10,
            type: type,
            content: `This is a new ${lessonDetails.label} lesson. Add your content here.`,
        };
        const newModules = modules.map(module => 
            module.id === moduleId 
                ? { ...module, lessons: [...module.lessons, newLesson] } 
                : module
        );
        onModulesChange(newModules);
    };

    const handleDeleteLesson = (moduleId: string, lessonId: string) => {
        const newModules = modules.map(module => 
            module.id === moduleId
                ? { ...module, lessons: module.lessons.filter(l => l.id !== lessonId) }
                : module
        );
        onModulesChange(newModules);
    };

    const startEditing = (type: 'module' | 'lesson', id: string, currentTitle: string) => {
        if (type === 'module') {
            setEditingModuleId(id);
            setEditingLessonId(null);
        } else {
            setEditingLessonId(id);
            setEditingModuleId(null);
        }
        setEditingValue(currentTitle);
    };

    const cancelEditing = () => {
        setEditingModuleId(null);
        setEditingLessonId(null);
        setEditingValue('');
    };

    const saveEditing = (e?: React.MouseEvent) => {
        e?.stopPropagation(); // Prevent card click when saving
        let newModules;
        if (editingModuleId) {
            newModules = modules.map(m => m.id === editingModuleId ? { ...m, title: editingValue } : m);
        } else if (editingLessonId) {
            newModules = modules.map(m => ({
                ...m,
                lessons: m.lessons.map(l => l.id === editingLessonId ? { ...l, title: editingValue } : l)
            }));
        }
        if (newModules) {
            onModulesChange(newModules);
        }
        cancelEditing();
    };

    return (
        <div className="space-y-4 p-2">
            {modules.map((module) => (
                <Card key={module.id} className="bg-muted/30">
                    <CardHeader className="flex flex-row items-center gap-4 p-4">
                       <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                       <div className="flex-1">
                         {editingModuleId === module.id ? (
                            <div className="flex items-center gap-2">
                                <Input value={editingValue} onChange={(e) => setEditingValue(e.target.value)} className="h-9" onKeyDown={(e) => e.key === 'Enter' && saveEditing()} />
                                <Button size="icon" className="h-9 w-9" onClick={saveEditing}><Check className="h-4 w-4" /></Button>
                                <Button size="icon" variant="ghost" className="h-9 w-9" onClick={cancelEditing}><X className="h-4 w-4" /></Button>
                            </div>
                         ) : (
                            <h3 className="text-lg font-semibold" onClick={() => startEditing('module', module.id, module.title)}>{module.title}</h3>
                         )}
                       </div>
                       <div className="flex items-center gap-2">
                           <Button variant="ghost" size="icon" onClick={() => startEditing('module', module.id, module.title)}><Edit className="h-4 w-4" /></Button>
                           <Button variant="ghost" size="icon" onClick={() => handleDeleteModule(module.id)}><Trash2 className="h-4 w-4" /></Button>
                           <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                   <Button variant="secondary" size="sm">
                                       <PlusCircle className="mr-2 h-4 w-4" />
                                       Add Lesson
                                   </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {lessonTypes.map(lessonType => {
                                        const Icon = lessonType.icon;
                                        return (
                                            <DropdownMenuItem key={lessonType.type} onClick={() => handleAddLesson(module.id, lessonType.type)}>
                                                <Icon className="mr-2 h-4 w-4" />
                                                <span>{lessonType.label}</span>
                                            </DropdownMenuItem>
                                        )
                                    })}
                                </DropdownMenuContent>
                           </DropdownMenu>
                       </div>
                    </CardHeader>
                    <CardContent className="pl-12 pr-4 pb-4">
                       <div className="space-y-3">
                            {module.lessons.length > 0 ? module.lessons.map(lesson => {
                               const lessonDetails = getLessonTypeDetails(lesson.type);
                               const Icon = lessonDetails.icon;
                               return (
                                 <div key={lesson.id} className="flex items-center gap-4 p-3 rounded-md border bg-background cursor-pointer hover:bg-accent/50" onClick={() => onSelectLesson(lesson)}>
                                     <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                     <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                                     {editingLessonId === lesson.id ? (
                                        <div className="flex-1 flex items-center gap-2">
                                            <Input value={editingValue} onChange={(e) => setEditingValue(e.target.value)} className="h-8" onKeyDown={(e) => e.key === 'Enter' && saveEditing()} />
                                            <Button size="icon" className="h-8 w-8" onClick={saveEditing}><Check className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={(e) => {e.stopPropagation(); cancelEditing();}}><X className="h-4 w-4" /></Button>
                                        </div>
                                     ) : (
                                         <>
                                            <span className="flex-1 font-medium" onClick={(e) => { e.stopPropagation(); startEditing('lesson', lesson.id, lesson.title)}}>{lesson.title}</span>
                                            <Badge variant="outline" className="hidden sm:inline-flex capitalize">{lessonDetails.label}</Badge>
                                            <span className="text-sm text-muted-foreground hidden md:inline-block">{lesson.duration} min</span>
                                            <div className="flex items-center gap-1">
                                                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); startEditing('lesson', lesson.id, lesson.title)}}><Edit className="h-4 w-4" /></Button>
                                                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleDeleteLesson(module.id, lesson.id)}}><Trash2 className="h-4 w-4" /></Button>
                                            </div>
                                         </>
                                     )}
                                 </div>
                               )
                            }) : (
                                <div className="text-center py-4">
                                    <p className="text-muted-foreground text-sm">This module has no lessons. Click "Add Lesson" to get started.</p>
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
