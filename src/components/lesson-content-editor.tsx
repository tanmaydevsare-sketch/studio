

'use client';

import type { Lesson } from '@/lib/types';
import { VideoLessonEditor } from './lesson-editors/video-lesson-editor';
import { RoleplayLessonEditor } from './lesson-editors/roleplay-lesson-editor';
import { FlashcardLessonEditor } from './lesson-editors/flashcard-lesson-editor';
import { DragDropLessonEditor } from './lesson-editors/drag-drop-lesson-editor';
import { HtmlPackageEditor } from './lesson-editors/html-package-editor';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { AlertTriangle, HelpCircle } from 'lucide-react';
import { MatchingLessonEditor } from './lesson-editors/matching-lesson-editor';
import { OrderingLessonEditor } from './lesson-editors/ordering-lesson-editor';
import { HotspotLessonEditor } from './lesson-editors/hotspot-lesson-editor';
import { FillBlanksLessonEditor } from './lesson-editors/fill-blanks-lesson-editor';
import { WordBankLessonEditor } from './lesson-editors/word-bank-lesson-editor';
import { NumericEntryLessonEditor } from './lesson-editors/numeric-entry-lesson-editor';
import { WrittenLessonEditor } from './lesson-editors/written-lesson-editor';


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
            case 'written':
                return <WrittenLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'quiz':
                 return (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><HelpCircle /> Quiz Lesson</CardTitle>
                            <CardDescription>This lesson type would present a quiz to the student. The quiz editor is under development.</CardDescription>
                        </CardHeader>
                         <CardContent>
                           <p className="text-muted-foreground">The full quiz editor is not yet implemented. This lesson will appear as a quiz in the course structure.</p>
                        </CardContent>
                    </Card>
                 );
            case 'roleplay':
                 return <RoleplayLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'flashcard':
                 return <FlashcardLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'drag-and-drop':
                 return <DragDropLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'html-package':
                 return <HtmlPackageEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'ordering':
                return <OrderingLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'matching':
                return <MatchingLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'hotspot':
                return <HotspotLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'fill-in-the-blanks':
                return <FillBlanksLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'word-bank':
                return <WordBankLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
            case 'numeric-entry':
                return <NumericEntryLessonEditor content={lesson.content} onContentChange={handleContentChange} />;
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
