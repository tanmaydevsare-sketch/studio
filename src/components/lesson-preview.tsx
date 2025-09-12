

'use client';

import type { Lesson } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlayCircle, FileText, Bot, Eye, BrainCircuit, FileQuestion, BookCopy, Layers, Clapperboard, Package } from 'lucide-react';
import { ScenarioEditor } from './scenario-editor';

interface LessonPreviewProps {
    lesson: Lesson | null;
}

const lessonTypeDetails: Record<Lesson['type'], { icon: React.ElementType, label: string, description: string }> = {
    video: { icon: PlayCircle, label: 'Video', description: 'Video Player Preview' },
    text: { icon: FileText, label: 'Text', description: 'This is the text content for the lesson.' },
    quiz: { icon: FileQuestion, label: 'Quiz', description: 'Interactive Quiz Preview' },
    'interactive-video': { icon: Clapperboard, label: 'Interactive Video', description: 'Interactive Video Preview' },
    scenario: { icon: BrainCircuit, label: 'Scenario', description: 'Interactive Scenario Editor' },
    roleplay: { icon: Bot, label: 'AI Roleplay', description: 'AI Roleplay Scenario Preview' },
    flashcard: { icon: BookCopy, label: 'Flashcards', description: 'Flashcard Deck Preview' },
    'drag-and-drop': { icon: Layers, label: 'Drag & Drop', description: 'Drag & Drop Activity Preview' },
    'html-package': { icon: Package, label: 'HTML Package', description: 'Interactive HTML Package Preview' },
};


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

    const details = lessonTypeDetails[lesson.type] || lessonTypeDetails.text;
    const Icon = details.icon;

    const renderLessonContent = () => {
        switch(lesson.type) {
            case 'video':
                return (
                    <div className="aspect-video bg-black rounded-lg flex flex-col items-center justify-center text-white/50">
                        <Icon className="h-16 w-16" />
                        <p className="mt-2 text-sm">{details.description}</p>
                    </div>
                );
            case 'text':
                return (
                    <div className="prose dark:prose-invert max-w-none p-4 border rounded-lg bg-background/50">
                        <p>{lesson.content?.text || details.description}</p>
                    </div>
                );
            case 'quiz':
            case 'roleplay':
            case 'flashcard':
            case 'drag-and-drop':
            case 'interactive-video':
            case 'html-package':
            case 'scenario':
                 return (
                     <div className="p-4 border rounded-lg bg-background/50 flex flex-col items-center justify-center text-muted-foreground h-60">
                        <Icon className="h-16 w-16 mb-2" />
                        <p>{details.description}</p>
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
                <CardDescription>Type: <span className="capitalize font-medium">{details.label}</span> | Duration: {lesson.duration} min</CardDescription>
            </CardHeader>
            <CardContent>
                {renderLessonContent()}
            </CardContent>
        </Card>
    );
}
