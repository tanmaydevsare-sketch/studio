

'use client';

import React, { useState, useEffect } from 'react';
import type { Course, Lesson, Module } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CourseSetup } from '@/components/course-setup';
import { CourseBuilder } from '@/components/course-builder';
import { Book, Settings, Gamepad2, ArrowLeft, FileCheck } from 'lucide-react';
import { GamificationEditor } from './gamification-editor';
import { LessonContentEditor } from './lesson-content-editor';
import { AssessmentEditor } from './assessment-editor';
import { ScrollArea } from './ui/scroll-area';


interface CourseEditorProps {
    course: Course;
    onSave: (course: Course) => void;
    onClose: () => void;
}

const defaultGamificationSettings = {
    pointsEnabled: true,
    leaderboardEnabled: true,
    pointsPerLesson: 10,
    pointsPerQuiz: 50,
    pointsPerRoleplay: 30,
    badges: [
        { id: 'badge-1', name: 'First Steps', imageUrl: 'https://picsum.photos/seed/badge1/100/100', description: 'Complete your first lesson' },
        { id: 'badge-2', name: 'Module Master', imageUrl: 'https://picsum.photos/seed/badge2/100/100', description: 'Complete a full module' },
        { id: 'badge-3', name: 'Perfect Score', imageUrl: 'https://picsum.photos/seed/badge3/100/100', description: 'Get 100% on a quiz' },
    ],
}


export function CourseEditor({ course: initialCourse, onSave, onClose }: CourseEditorProps) {
    const [course, setCourse] = useState<Course>(initialCourse);
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
    const [activeView, setActiveView] = useState<'tabs' | 'lessonEditor'>('tabs');

    useEffect(() => {
        setCourse({
            ...initialCourse,
            gamification: initialCourse.gamification || defaultGamificationSettings,
            assessments: initialCourse.assessments || [],
        });
    }, [initialCourse]);

    const handleSave = () => {
        onSave(course);
    };
    
    const handleSelectLesson = (lesson: Lesson) => {
        setSelectedLesson(lesson);
        setActiveView('lessonEditor');
    }
    
    const handleBackToStructure = () => {
        setSelectedLesson(null);
        setActiveView('tabs');
    }
    
    const handleLessonUpdate = (updatedLesson: Lesson) => {
        const newModules = course.modules.map(module => ({
            ...module,
            lessons: module.lessons.map(lesson =>
                lesson.id === updatedLesson.id ? updatedLesson : lesson
            )
        }));
        setCourse(prev => ({ ...prev, modules: newModules }));
    };


    return (
        <div className="flex flex-col h-full">
            <DialogHeader>
                <DialogTitle className="text-2xl font-bold font-heading tracking-tight">{course.title}</DialogTitle>
                <DialogDescription>
                    {activeView === 'tabs' ? 'Use the tabs below to build and configure your course.' : `Editing Lesson: ${selectedLesson?.title}`}
                </DialogDescription>
            </DialogHeader>

            <div className="flex-grow min-h-0">
                {activeView === 'tabs' ? (
                    <Tabs defaultValue="structure" className="h-full flex flex-col">
                        <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="setup">
                                <Settings className="mr-2 h-4 w-4" />
                                Course Setup
                            </TabsTrigger>
                            <TabsTrigger value="structure">
                                <Book className="mr-2 h-4 w-4" />
                                Structure & Content
                            </TabsTrigger>
                             <TabsTrigger value="assessments">
                                <FileCheck className="mr-2 h-4 w-4" />
                                Assessments
                            </TabsTrigger>
                            <TabsTrigger value="gamification">
                                <Gamepad2 className="mr-2 h-4 w-4" />
                                Gamification
                            </TabsTrigger>
                        </TabsList>
                        
                        <div className="flex-grow relative">
                            <TabsContent value="setup" className="absolute inset-0">
                                <ScrollArea className="h-full w-full">
                                    <CourseSetup course={course} setCourse={setCourse} />
                                </ScrollArea>
                            </TabsContent>
                            <TabsContent value="structure" className="absolute inset-0">
                                <ScrollArea className="h-full w-full">
                                    <CourseBuilder 
                                        course={course}
                                        onSelectLesson={handleSelectLesson} 
                                    />
                                </ScrollArea>
                            </TabsContent>
                             <TabsContent value="assessments" className="absolute inset-0">
                                 <ScrollArea className="h-full w-full">
                                    <AssessmentEditor 
                                        assessments={course.assessments || []}
                                        onAssessmentsChange={(assessments) => setCourse(prev => ({...prev, assessments}))}
                                    />
                                </ScrollArea>
                            </TabsContent>
                            <TabsContent value="gamification" className="absolute inset-0">
                                <ScrollArea className="h-full w-full">
                                    <GamificationEditor 
                                        gamificationSettings={course.gamification} 
                                        onGamificationChange={(settings) => setCourse(prev => ({...prev, gamification: settings}))} 
                                    />
                                </ScrollArea>
                            </TabsContent>
                        </div>
                    </Tabs>
                ) : (
                    <div className="p-2 h-full flex flex-col">
                        <div className="flex-shrink-0 mb-4">
                            <Button variant="outline" onClick={handleBackToStructure}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Course Structure
                            </Button>
                        </div>
                        <div className="flex-grow overflow-auto">
                            <LessonContentEditor 
                                lesson={selectedLesson!}
                                onLessonUpdate={handleLessonUpdate}
                            />
                        </div>
                    </div>
                )}
            </div>

            <DialogFooter className="border-t pt-4">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button onClick={handleSave}>Save and Close</Button>
            </DialogFooter>
        </div>
    );
}
