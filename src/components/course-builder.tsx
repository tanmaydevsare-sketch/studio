

'use client';

import type { Course, Module, Lesson } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, GripVertical, Edit, Trash2, Video, FileText, Bot, Check, X, FileQuestion, BrainCircuit, Layers, BookCopy, Clapperboard, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { ModulePreview } from './module-preview';
import { cn } from '@/lib/utils';

const lessonTypes: { type: Lesson['type']; label: string; icon: React.ElementType }[] = [
    { type: 'video', label: 'Video', icon: Video },
    { type: 'text', label: 'Text', icon: FileText },
    { type: 'quiz', label: 'Quiz', icon: FileQuestion },
    { type: 'interactive-video', label: 'Interactive Video', icon: Clapperboard },
    { type: 'roleplay', label: 'AI Chat Roleplay', icon: Bot },
    { type: 'flashcard', label: 'Flashcards', icon: BookCopy },
    { type: 'drag-and-drop', label: 'Drag & Drop Activity', icon: Layers },
    { type: 'html-package', label: 'HTML5 Package', icon: Package },
    { type: 'scenario', label: 'Interactive Scenario', icon: BrainCircuit },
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
    const [selectedModule, setSelectedModule] = useState<Module | null>(course.modules[0] || null);

    const onModulesChange = (newModules: Module[]) => {
        setModules(newModules);
        // This is a bit of a hack, but it works for now to keep parent state in sync.
        course.modules = newModules; 
    }

    const handleAddModule = () => {
        const newModule: Module = {
            id: `module-${Date.now()}`,
            title: `New Module ${modules.length + 1}`,
            lessons: [],
        };
        onModulesChange([...modules, newModule]);
        setSelectedModule(newModule);
    };
    
    const handleDeleteModule = (moduleId: string) => {
        const newModules = modules.filter(m => m.id !== moduleId);
        onModulesChange(newModules);
        if (selectedModule?.id === moduleId) {
            setSelectedModule(newModules[0] || null);
        }
    };

    const handleAddLesson = (moduleId: string, type: Lesson['type']) => {
        const lessonDetails = getLessonTypeDetails(type);
        const newLesson: Lesson = {
            id: `lesson-${Date.now()}`,
            title: `New ${lessonDetails.label}`,
            duration: 10,
            type: type,
            content: {}, // Initialize with empty content object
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

    const saveEditing = (e?: React.MouseEvent | React.KeyboardEvent) => {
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
    
    const handleModuleSelect = (module: Module) => {
        if (editingModuleId !== module.id) {
            setSelectedModule(module);
        }
    }

    return (
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            <div className="flex flex-col gap-4">
                <ScrollArea className="h-full pr-4 -mr-4">
                    <div className="space-y-4 pb-4">
                        {modules.map((module) => (
                            <Card 
                                key={module.id} 
                                className={cn(
                                    "bg-muted/30 cursor-pointer",
                                    selectedModule?.id === module.id && 'border-primary shadow-lg'
                                )}
                                onClick={() => handleModuleSelect(module)}
                            >
                                <CardHeader className="flex flex-row items-center gap-4 p-4">
                                   <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                   <div className="flex-1">
                                     {editingModuleId === module.id ? (
                                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                            <Input value={editingValue} onChange={(e) => setEditingValue(e.target.value)} className="h-9" onKeyDown={(e) => e.key === 'Enter' && saveEditing(e)} />
                                            <Button size="icon" className="h-9 w-9" onClick={saveEditing}><Check className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="ghost" className="h-9 w-9" onClick={cancelEditing}><X className="h-4 w-4" /></Button>
                                        </div>
                                     ) : (
                                        <h3 className="text-lg font-semibold" onDoubleClick={() => startEditing('module', module.id, module.title)}>{module.title}</h3>
                                     )}
                                   </div>
                                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-9 w-9">
                                                    <PlusCircle className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                {lessonTypes.map(lessonType => {
                                                    const Icon = lessonType.icon;
                                                    return (
                                                        <DropdownMenuItem key={lessonType.type} onClick={() => handleAddLesson(module.id, lessonType.type)}>
                                                            <Icon className="mr-2 h-4 w-4" />
                                                            <span>Add {lessonType.label}</span>
                                                        </DropdownMenuItem>
                                                    )
                                                })}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                       <Button variant="ghost" size="icon" onClick={() => startEditing('module', module.id, module.title)}><Edit className="h-4 w-4" /></Button>
                                       <Button variant="ghost" size="icon" onClick={() => handleDeleteModule(module.id)}><Trash2 className="h-4 w-4" /></Button>
                                   </div>
                                </CardHeader>
                            </Card>
                        ))}

                        <Button variant="outline" size="lg" className="w-full" onClick={handleAddModule}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Module
                        </Button>
                    </div>
                </ScrollArea>
            </div>
            <div className="h-full">
                <ModulePreview
                    module={selectedModule}
                    onAddLesson={handleAddLesson}
                    onDeleteLesson={handleDeleteLesson}
                    onSelectLesson={onSelectLesson}
                    lessonTypes={lessonTypes}
                    getLessonTypeDetails={getLessonTypeDetails}
                />
            </div>
       </div>
    );
}
