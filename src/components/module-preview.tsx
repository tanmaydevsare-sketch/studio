

'use client';

import type { Module, Lesson } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { PlusCircle, Edit, Trash2, GripVertical, Eye } from "lucide-react";
import { Badge } from "./ui/badge";

interface ModulePreviewProps {
    module: Module | null;
    lessonTypes: { type: Lesson['type']; label: string; icon: React.ElementType }[];
    getLessonTypeDetails: (type: Lesson['type']) => { type: Lesson['type']; label: string; icon: React.ElementType };
    onAddLesson: (moduleId: string, type: Lesson['type']) => void;
    onDeleteLesson: (moduleId: string, lessonId: string) => void;
    onSelectLesson: (lesson: Lesson) => void;
}

export function ModulePreview({ module, lessonTypes, getLessonTypeDetails, onAddLesson, onDeleteLesson, onSelectLesson }: ModulePreviewProps) {
    if (!module) {
        return (
            <Card className="sticky top-20 h-full">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Eye className="h-6 w-6" />
                        Module Preview
                    </CardTitle>
                    <CardDescription>Select a module from the list to see its lessons here.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">No module selected</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="sticky top-20 h-full flex flex-col">
            <CardHeader>
                <CardTitle>{module.title}</CardTitle>
                <CardDescription>
                    {module.lessons.length} lesson(s) in this module.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-3 overflow-y-auto">
                {module.lessons.length > 0 ? module.lessons.map(lesson => {
                   const lessonDetails = getLessonTypeDetails(lesson.type);
                   const Icon = lessonDetails.icon;
                   return (
                     <div key={lesson.id} className="flex items-center gap-4 p-3 rounded-md border bg-background cursor-pointer hover:bg-accent/50" onClick={() => onSelectLesson(lesson)}>
                         <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab flex-shrink-0" />
                         <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                         <span className="flex-1 font-medium truncate">{lesson.title}</span>
                         <Badge variant="outline" className="hidden sm:inline-flex capitalize">{lessonDetails.label}</Badge>
                         <span className="text-sm text-muted-foreground hidden md:inline-block">{lesson.duration} min</span>
                         <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                             <Button variant="ghost" size="icon" onClick={() => onSelectLesson(lesson)}><Edit className="h-4 w-4" /></Button>
                             <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); onDeleteLesson(module.id, lesson.id)}}><Trash2 className="h-4 w-4" /></Button>
                         </div>
                     </div>
                   )
                }) : (
                    <div className="text-center py-10">
                        <p className="text-muted-foreground text-sm">This module has no lessons yet.</p>
                    </div>
                )}
            </CardContent>
            {module && (
                <div className="p-6 pt-0 mt-auto border-t">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="sm" className="w-full">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Lesson to Module
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56">
                            {lessonTypes.map(lessonType => {
                                const Icon = lessonType.icon;
                                return (
                                    <DropdownMenuItem key={lessonType.type} onClick={() => onAddLesson(module.id, lessonType.type)}>
                                        <Icon className="mr-2 h-4 w-4" />
                                        <span>{lessonType.label}</span>
                                    </DropdownMenuItem>
                                )
                            })}
                        </DropdownMenuContent>
                </DropdownMenu>
                </div>
            )}
        </Card>
    );
}
