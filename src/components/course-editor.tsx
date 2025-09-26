

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import type { Course, Lesson, Module } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CourseSetup } from '@/components/course-setup';
import { CourseBuilder } from '@/components/course-builder';
import { Book, Settings, ArrowLeft, FileCheck, Award, Save } from 'lucide-react';
import { GamificationEditor } from './gamification-editor';
import { LessonContentEditor } from './lesson-content-editor';
import { ExamEditor } from './exam-editor';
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
    const [course, setCourse] = useState<Course>(() => produce(initialCourse, draft => {
        draft.gamification = draft.gamification ?? defaultGamificationSettings;
        draft.assessments = draft.assessments ?? [];
    }));
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
    const [activeView, setActiveView] = useState<'tabs' | 'lessonEditor'>('tabs');
    const [isSaving, setIsSaving] = useState(false);
    
    const isNewCourse = initialCourse.id.startsWith('new-');

    const debouncedOnSave = useDebouncedCallback(() => {
        setIsSaving(true);
        // Here you would typically call an API to save the course
        // For now, we just simulate a save with a timeout
        setTimeout(() => {
            setIsSaving(false);
        }, 1000);
      }, 1000);


    useEffect(() => {
        // Debounce the save function whenever the course state changes
        debouncedOnSave();
    }, [course, debouncedOnSave]);
    
    const handleCourseChange = useCallback((newCourseData: Partial<Course>) => {
        setCourse(prev => ({...prev, ...newCourseData}));
    }, []);
    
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
    }, []);

    const handleModulesChange = useCallback((modules: Module[]) => {
        setCourse(prev => ({...prev, modules}));
    }, []);


    return (
        <div className="flex flex-col h-full">
            <DialogHeader>
                <DialogTitle>{isNewCourse ? 'Create New Course' : `Editing: ${course.title}`}</DialogTitle>
                <DialogDescription>
                  {isNewCourse ? 'Configure your new course. All changes are saved automatically.' : 'Modify your course details, structure, and settings. All changes are saved automatically.'}
                </DialogDescription>
            </DialogHeader>
            <div className="flex-grow min-h-0 py-4">
                {activeView === 'tabs' ? (
                    <Tabs defaultValue="setup" className="h-full flex flex-col">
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
                                    onCourseChange={handleCourseChange} 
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
                                <ExamEditor
                                    exam={null}
                                    onSave={(newAssessment) => {
                                        setCourse(prev => produce(prev, draft => {
                                            if (!draft.assessments) {
                                                draft.assessments = [];
                                            }
                                            const existingIndex = draft.assessments.findIndex(a => a.id === newAssessment.id);
                                            if (existingIndex > -1) {
                                                draft.assessments[existingIndex] = newAssessment;
                                            } else {
                                                draft.assessments.push(newAssessment);
                                            }
                                        }));
                                    }}
                                    onClose={() => {}}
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
                            {selectedLesson && (
                                <LessonContentEditor 
                                    lesson={selectedLesson}
                                    onLessonUpdate={handleLessonUpdate}
                                />
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="flex-shrink-0 border-t pt-4 flex justify-between items-center">
                 <div className="text-sm text-muted-foreground">
                    {isSaving && 'Saving...'}
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSaveAndClose}>
                        <Save className="mr-2 h-4 w-4" />
                        {isNewCourse ? 'Create Course' : 'Save and Close'}
                    </Button>
                </div>
            </div>
        </div>
    );
}

    