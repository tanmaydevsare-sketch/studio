

'use client';

import type { Course, Module, Lesson } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, GripVertical, Edit, Trash2, Video, FileText, Bot, Check, X, Layers, BookCopy, Package, ListOrdered, GitCompareArrows, MousePointerClick, HelpCircle, MessageSquareQuote, Pilcrow, Hash } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useState, useEffect } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { ModulePreview } from './module-preview';
import { cn } from '@/lib/utils';
import { produce } from 'immer';

const lessonTypes: { type: Lesson['type']; label: string; icon: React.ElementType }[] = [
    { type: 'video', label: 'Video', icon: Video },
    { type: 'text', label: 'Text', icon: FileText },
    { type: 'quiz', label: 'Quiz', icon: HelpCircle },
    { type: 'ordering', label: 'Ordering', icon: ListOrdered },
    { type: 'matching', label: 'Matching', icon: GitCompareArrows },
    { type: 'hotspot', label: 'Hotspot', icon: MousePointerClick },
    { type: 'roleplay', label: 'Chat Roleplay', icon: Bot },
    { type: 'flashcard', label: 'Flashcards', icon: BookCopy },
    { type: 'drag-and-drop', label: 'Drag & Drop', icon: Layers },
    { type: 'html-package', label: 'HTML5 Package', icon: Package },
    { type: 'fill-in-the-blanks', label: 'Fill in the Blanks', icon: MessageSquareQuote },
    { type: 'word-bank', label: 'Word Bank', icon: Pilcrow },
    { type: 'numeric-entry', label: 'Numeric Entry', icon: Hash },
];

const getLessonTypeDetails = (type: Lesson['type']) => {
    return lessonTypes.find(t => t.type === type) || { type: 'text', label: 'Text', icon: FileText };
}

interface CourseBuilderProps {
    course: Course;
    onSelectLesson: (lesson: Lesson) => void;
    onModulesChange: (modules: Module[]) => void;
}

export function CourseBuilder({ course, onSelectLesson, onModulesChange }: CourseBuilderProps) {
    const { modules } = course;
    const [editingModuleId, setEditingModuleId] = useState<string | null>(null);
    const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
    const [editingValue, setEditingValue] = useState('');
    const [selectedModule, setSelectedModule] = useState<Module | null>(null);

    useEffect(() => {
        if (modules.length > 0 && !selectedModule) {
            setSelectedModule(modules[0]);
        } else if (selectedModule) {
            const stillExists = modules.find(m => m.id === selectedModule.id);
            setSelectedModule(stillExists || modules[0] || null);
        } else {
            setSelectedModule(modules[0] || null);
        }
    }, [modules, selectedModule]);


    const handleAddModule = () => {
        const newModule: Module = {
            id: `module-${Date.now()}`,
            title: `New Module ${modules.length + 1}`,
            lessons: [],
        };
        const newModules = [...modules, newModule];
        onModulesChange(newModules);
        setSelectedModule(newModule);
    };
    
    const handleDeleteModule = (moduleId: string) => {
        const newModules = produce(modules, draft => {
            const index = draft.findIndex(m => m.id === moduleId);
            if (index !== -1) {
                draft.splice(index, 1);
            }
        });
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
        
        const newModules = produce(modules, draft => {
            const module = draft.find(m => m.id === moduleId);
            if(module) {
                module.lessons.push(newLesson);
            }
        });
        
        onModulesChange(newModules);
        const updatedModule = newModules.find(m => m.id === moduleId);
        setSelectedModule(updatedModule || null);
        onSelectLesson(newLesson); // Go straight to the editor
    };

    const handleDeleteLesson = (moduleId: string, lessonId: string) => {
        const newModules = produce(modules, draft => {
            const module = draft.find(m => m.id === moduleId);
            if (module) {
                module.lessons = module.lessons.filter(l => l.id !== lessonId);
            }
        });
        onModulesChange(newModules);
        const updatedModule = newModules.find(m => m.id === moduleId);
        if (updatedModule) {
            setSelectedModule(updatedModule);
        }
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
        
        const newModules = produce(modules, draft => {
            if (editingModuleId) {
                const module = draft.find(m => m.id === editingModuleId);
                if (module) module.title = editingValue;
            } else if (editingLessonId) {
                for (const module of draft) {
                    const lesson = module.lessons.find(l => l.id === editingLessonId);
                    if (lesson) {
                        lesson.title = editingValue;
                        break;
                    }
                }
            }
        });
        
        onModulesChange(newModules);
        
        if (editingModuleId) {
            const updatedModule = newModules.find(m => m.id === editingModuleId);
            if (updatedModule) setSelectedModule(updatedModule);
        } else if (selectedModule) {
            const updatedSelectedModule = newModules.find(m => m.id === selectedModule.id);
            if (updatedSelectedModule) setSelectedModule(updatedSelectedModule);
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
                                    "bg-muted/30 cursor-pointer relative",
                                    selectedModule?.id === module.id && 'border-primary shadow-lg'
                                )}
                                onClick={() => handleModuleSelect(module)}
                            >
                                <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab absolute top-1/2 -translate-y-1/2 left-4" />
                                <CardHeader className="flex flex-row items-center gap-4 p-4 pl-12">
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
