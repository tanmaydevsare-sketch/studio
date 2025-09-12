

'use client';

import type { Lesson } from '@/lib/types';
import { VideoLessonEditor } from './lesson-editors/video-lesson-editor';
import { TextLessonEditor } from './lesson-editors/text-lesson-editor';
import { QuizLessonEditor } from './lesson-editors/quiz-lesson-editor';
import { RoleplayLessonEditor } from './lesson-editors/roleplay-lesson-editor';
import { InteractiveVideoEditor } from './lesson-editors/interactive-video-editor';
import { FlashcardLessonEditor } from './lesson-editors/flashcard-lesson-editor';
import { DragDropLessonEditor } from './lesson-editors/drag-drop-lesson-editor';
import { HtmlPackageEditor } from './lesson-editors/html-package-editor';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { AlertTriangle } from 'lucide-react';
import { ScenarioLessonEditor } from './lesson-editors/scenario-lesson-editor';

interface LessonContentEditorProps {
    lesson: Lesson;
    onLessonUpdate: (updatedLesson: Lesson) => void;
}

export function LessonContentEditor({ lesson, onLessonUpdate }: LessonContentEditorProps) {

    const handleContentChange = (newContent: any) => {
        onLessonUpdate({ ...lesson, content: newContent });
    };

    const renderEditor = () => {
        switch (lesson.type) {
            case 'video':
                return <VideoLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'text':
                return <TextLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'quiz':
                 return <QuizLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'roleplay':
                 return <RoleplayLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'interactive-video':
                 return <InteractiveVideoEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'flashcard':
                 return <FlashcardLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'drag-and-drop':
                 return <DragDropLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'html-package':
                 return <HtmlPackageEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'scenario':
                return <ScenarioLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            default:
                return (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><AlertTriangle /> Unknown Lesson Type</CardTitle>
                            <CardDescription>The editor for lesson type "{lesson.type}" could not be found.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Please select a different lesson or check the lesson type configuration.</p>
                        </CardContent>
                    </Card>
                );
        }
    }

    return (
        <div>
            {renderEditor()}
        </div>
    );
}
