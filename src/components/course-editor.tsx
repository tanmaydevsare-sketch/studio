

'use client';

import React, { useState, useEffect } from 'react';
import type { Course, Lesson, Module, Badge as BadgeType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CourseSetup } from '@/components/course-setup';
import { CourseBuilder } from '@/components/course-builder';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Award, Star, Trophy, PlusCircle, Trash2, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { Book, Settings, Gamepad2 } from 'lucide-react';
import { ScenarioEditor } from './scenario-editor';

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

function LessonEditor({ lesson, onBack }: { lesson: Lesson, onBack: () => void }) {
    if (!lesson) return null;

    const renderLessonContent = () => {
        switch (lesson.type) {
            case 'scenario':
                return <ScenarioEditor />;
            // Add other lesson type editors here
            default:
                return (
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit {lesson.type} content</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Editing interface for '{lesson.title}' would be here.</p>
                        </CardContent>
                    </Card>
                );
        }
    };

    return (
        <div className="p-2 h-full flex flex-col">
             <div className="flex-shrink-0 mb-4">
                <Button variant="outline" onClick={onBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Course Structure
                </Button>
            </div>
            <div className="flex-grow overflow-auto">
                {renderLessonContent()}
            </div>
        </div>
    );
}


export function CourseEditor({ course: initialCourse, onSave, onClose }: CourseEditorProps) {
    const [course, setCourse] = useState<Course>(initialCourse);
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
    const [activeView, setActiveView] = useState<'tabs' | 'lessonEditor'>('tabs');

    useEffect(() => {
        setCourse({
            ...initialCourse,
            gamification: initialCourse.gamification || defaultGamificationSettings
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

    const handleGamificationChange = (key: string, value: any) => {
        setCourse(prev => ({
            ...prev,
            gamification: {
                ...prev.gamification!,
                [key]: value,
            }
        }));
    };

    const handleAddBadge = () => {
        const newBadge: BadgeType = {
            id: `badge-${Date.now()}`,
            name: "New Achievement",
            description: "A short description",
            imageUrl: `https://picsum.photos/seed/badge${Date.now()}/100/100`
        };
        handleGamificationChange('badges', [...course.gamification!.badges, newBadge]);
    };

    const handleDeleteBadge = (badgeId: string) => {
        handleGamificationChange('badges', course.gamification!.badges.filter(b => b.id !== badgeId));
    };

    return (
        <div className="flex flex-col h-full">
            <DialogHeader>
                <DialogTitle className="text-2xl font-bold font-heading tracking-tight">{course.title}</DialogTitle>
                <DialogDescription>
                    {activeView === 'tabs' ? 'Use the tabs below to build and configure your course.' : `Editing: ${selectedLesson?.title}`}
                </DialogDescription>
            </DialogHeader>

            <div className="flex-grow min-h-0">
                {activeView === 'tabs' ? (
                    <Tabs defaultValue="structure" className="h-full flex flex-col">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="setup">
                                <Settings className="mr-2 h-4 w-4" />
                                Course Setup
                            </TabsTrigger>
                            <TabsTrigger value="structure">
                                <Book className="mr-2 h-4 w-4" />
                                Structure & Content
                            </TabsTrigger>
                            <TabsTrigger value="gamification">
                                <Gamepad2 className="mr-2 h-4 w-4" />
                                Gamification
                            </TabsTrigger>
                        </TabsList>
                        
                        <div className="flex-grow p-1 overflow-y-auto">
                            <TabsContent value="setup">
                                <CourseSetup course={course} setCourse={setCourse} />
                            </TabsContent>
                            <TabsContent value="structure" className="h-full">
                                <CourseBuilder 
                                    course={course}
                                    onSelectLesson={handleSelectLesson} 
                                />
                            </TabsContent>
                            <TabsContent value="gamification">
                                <div className="space-y-8 p-2">
                                     <Card>
                                        <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Star className="h-6 w-6" />
                                            Points System
                                        </CardTitle>
                                        <CardDescription>
                                            Award points for completing lessons, quizzes, and other activities.
                                        </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            <div className="flex items-center justify-between rounded-lg border p-4">
                                                <div className="space-y-0.5">
                                                    <Label htmlFor="enable-points" className="text-base">Enable Points</Label>
                                                    <p className="text-sm text-muted-foreground">
                                                    Turn the points system on or off for this course.
                                                    </p>
                                                </div>
                                                <Switch 
                                                    id="enable-points" 
                                                    checked={course.gamification?.pointsEnabled}
                                                    onCheckedChange={(checked) => handleGamificationChange('pointsEnabled', checked)}
                                                />
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <div>
                                                    <Label htmlFor="lesson-points">Points per Lesson</Label>
                                                    <Input id="lesson-points" type="number" value={course.gamification?.pointsPerLesson} onChange={(e) => handleGamificationChange('pointsPerLesson', parseInt(e.target.value) || 0)} />
                                                </div>
                                                <div>
                                                    <Label htmlFor="quiz-points">Points per Quiz</Label>
                                                    <Input id="quiz-points" type="number" value={course.gamification?.pointsPerQuiz} onChange={(e) => handleGamificationChange('pointsPerQuiz', parseInt(e.target.value) || 0)} />
                                                </div>
                                                <div>
                                                    <Label htmlFor="roleplay-points">Points per Roleplay</Label>
                                                    <Input id="roleplay-points" type="number" value={course.gamification?.pointsPerRoleplay} onChange={(e) => handleGamificationChange('pointsPerRoleplay', parseInt(e.target.value) || 0)} />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Award className="h-6 w-6" />
                                            Badges & Achievements
                                        </CardTitle>
                                        <CardDescription>
                                            Create and manage badges that students can earn for their accomplishments.
                                        </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex justify-end mb-4">
                                                <Button onClick={handleAddBadge}><PlusCircle className="mr-2 h-4 w-4" />Create New Badge</Button>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                                {course.gamification?.badges.map(badge => (
                                                    <div key={badge.id} className="border rounded-lg p-4 text-center flex flex-col items-center">
                                                        <Image src={badge.imageUrl} alt={badge.name} width={80} height={80} className="rounded-full mb-2" data-ai-hint="illustration award" />
                                                        <h4 className="font-semibold">{badge.name}</h4>
                                                        <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                                                        <div className="flex gap-2 mt-auto">
                                                            <Button size="sm" variant="outline">Edit</Button>
                                                            <Button size="sm" variant="destructive" className="px-2 py-1 h-auto" onClick={() => handleDeleteBadge(badge.id)}><Trash2 className="h-4 w-4" /></Button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Trophy className="h-6 w-6" />
                                            Leaderboard
                                        </CardTitle>
                                        <CardDescription>
                                            Configure the student leaderboard for this course.
                                        </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex items-center justify-between rounded-lg border p-4">
                                                <div className="space-y-0.5">
                                                    <Label htmlFor="enable-leaderboard" className="text-base">Enable Leaderboard</Label>
                                                    <p className="text-sm text-muted-foreground">
                                                    Display a leaderboard to foster friendly competition.
                                                    </p>
                                                </div>
                                                <Switch 
                                                    id="enable-leaderboard" 
                                                    checked={course.gamification?.leaderboardEnabled}
                                                    onCheckedChange={(checked) => handleGamificationChange('leaderboardEnabled', checked)}
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                ) : (
                    <LessonEditor lesson={selectedLesson!} onBack={handleBackToStructure} />
                )}
            </div>

            <DialogFooter className="border-t pt-4">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button onClick={handleSave}>Save and Close</Button>
            </DialogFooter>
        </div>
    );
}
