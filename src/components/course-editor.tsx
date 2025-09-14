

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Course, Lesson, Module } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CourseSetup } from '@/components/course-setup';
import { CourseBuilder } from '@/components/course-builder';
import { Book, Settings, ArrowLeft, FileCheck, Award, Save } from 'lucide-react';
import { GamificationEditor } from './gamification-editor';
import { LessonContentEditor } from './lesson-content-editor';
import { AssessmentEditor } from './assessment-editor';
import { produce } from 'immer';
import { useDebouncedCallback } from 'use-debounce';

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
    const [isSaving, setIsSaving] = useState(false);
    const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    
    // This effect ensures that if a new course is passed in, the editor's state updates.
    useEffect(() => {
        setCourse({
            ...initialCourse,
            gamification: initialCourse.gamification || defaultGamificationSettings,
            assessments: initialCourse.assessments || [],
        });
        // Reset view when the course changes
        setActiveView('tabs');
        setSelectedLesson(null);
    }, [initialCourse]);


    const triggerSaveIndicator = useDebouncedCallback(() => {
        setIsSaving(true);
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(() => {
            setIsSaving(false);
        }, 1000);
    }, 300);

    const handleCourseChange = (newCourseData: Partial<Course>) => {
        setCourse(prev => ({...prev, ...newCourseData}));
        triggerSaveIndicator();
    }
    
    const handleSaveAndClose = () => {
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
    
    const handleLessonUpdate = useCallback((updatedLesson: Lesson) => {
        setCourse(produce(draft => {
            for (const module of draft.modules) {
                const lessonIndex = module.lessons.findIndex(l => l.id === updatedLesson.id);
                if (lessonIndex !== -1) {
                    module.lessons[lessonIndex] = updatedLesson;
                    break;
                }
            }
        }));
        triggerSaveIndicator();
    }, [triggerSaveIndicator]);

    const handleModulesChange = useCallback((modules: Module[]) => {
        setCourse(prev => ({...prev, modules}));
        triggerSaveIndicator();
    }, [triggerSaveIndicator]);


    return (
        <div className="flex flex-col h-full">
            <DialogHeader className="flex-row justify-between items-center">
                <div>
                    <DialogTitle className="text-2xl font-bold font-heading tracking-tight">{course.title}</DialogTitle>
                    <DialogDescription>
                        {activeView === 'tabs' ? 'Use the tabs below to build and configure your course.' : `Editing Lesson: ${selectedLesson?.title}`}
                    </DialogDescription>
                </div>
                 {isSaving && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mr-4">
                        <Save className="h-4 w-4 animate-pulse" />
                        <span>Saving...</span>
                    </div>
                )}
            </DialogHeader>

            <div className="flex-grow min-h-0 py-4">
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
                            <TabsTrigger value="rewards">
                                <Award className="mr-2 h-4 w-4" />
                                Rewards
                            </TabsTrigger>
                        </TabsList>
                        
                         <TabsContent value="setup" className="flex-grow overflow-hidden">
                            <div className="h-full overflow-y-auto pr-2">
                                <CourseSetup 
                                    course={course} 
                                    onCourseChange={(data) => handleCourseChange(data)} 
                                />
                            </div>
                        </TabsContent>
                        <TabsContent value="structure" className="flex-grow overflow-hidden">
                           <CourseBuilder 
                                course={course}
                                onSelectLesson={handleSelectLesson} 
                                onModulesChange={handleModulesChange}
                            />
                        </TabsContent>
                        <TabsContent value="assessments" className="flex-grow overflow-hidden">
                             <div className="h-full overflow-y-auto pr-2">
                                <AssessmentEditor 
                                    assessments={course.assessments || []}
                                    onAssessmentsChange={(assessments) => handleCourseChange({assessments})}
                                />
                            </div>
                        </TabsContent>
                        <TabsContent value="rewards" className="flex-grow overflow-hidden">
                             <div className="h-full overflow-y-auto pr-2">
                                <GamificationEditor 
                                    gamificationSettings={course.gamification} 
                                    onGamificationChange={(settings) => handleCourseChange({gamification: settings})} 
                                />
                            </div>
                        </TabsContent>
                    </Tabs>
                ) : (
                    <div className="p-2 h-full flex flex-col">
                        <div className="flex-shrink-0 mb-4">
                            <Button variant="outline" onClick={handleBackToStructure}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Course Structure
                            </Button>
                        </div>
                        <div className="flex-grow overflow-auto pr-2">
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
                <Button onClick={handleSaveAndClose}>Save and Close</Button>
            </DialogFooter>
        </div>
    );
}
