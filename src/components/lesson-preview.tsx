
'use client';

import type { Lesson } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlayCircle, FileText, HelpCircle, Bot, Eye } from 'lucide-react';

interface LessonPreviewProps {
    lesson: Lesson | null;
}

export function LessonPreview({ lesson }: LessonPreviewProps) {
    if (!lesson) {
        return (
            <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Eye className="h-6 w-6" />
                        Lesson Preview
                    </CardTitle>
                    <CardDescription>Select a lesson from the list on the left to see its preview here.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-64">
                    <p className="text-muted-foreground">No lesson selected</p>
                </CardContent>
            </Card>
        );
    }

    const renderLessonContent = () => {
        switch(lesson.type) {
            case 'video':
                return (
                    <div className="aspect-video bg-black rounded-lg flex flex-col items-center justify-center text-white/50">
                        <PlayCircle className="h-16 w-16" />
                        <p className="mt-2 text-sm">Video Player Preview</p>
                    </div>
                );
            case 'text':
                return (
                    <div className="prose dark:prose-invert max-w-none p-4 border rounded-lg bg-background/50">
                        <p>{lesson.content || 'This is the text content for the lesson.'}</p>
                    </div>
                );
            case 'quiz':
                return (
                    <div className="p-4 border rounded-lg bg-background/50 flex flex-col items-center justify-center text-muted-foreground">
                        <HelpCircle className="h-16 w-16 mb-2" />
                        <p>Interactive Quiz Preview</p>
                    </div>
                );
            case 'roleplay':
                return (
                     <div className="p-4 border rounded-lg bg-background/50 flex flex-col items-center justify-center text-muted-foreground">
                        <Bot className="h-16 w-16 mb-2" />
                        <p>AI Roleplay Scenario Preview</p>
                    </div>
                );
            default:
                return <p>Lesson content not available.</p>;
        }
    }

    return (
        <Card className="sticky top-20">
            <CardHeader>
                <CardTitle>{lesson.title}</CardTitle>
                <CardDescription>Type: <span className="capitalize font-medium">{lesson.type}</span> | Duration: {lesson.duration} min</CardDescription>
            </CardHeader>
            <CardContent>
                {renderLessonContent()}
            </CardContent>
        </Card>
    );
}
