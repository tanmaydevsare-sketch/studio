
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';

const RichTextEditor = dynamic(() => import('../rich-text-editor').then(mod => mod.RichTextEditor), { ssr: false });

interface WrittenLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function WrittenLessonEditor({ content, onContentChange }: WrittenLessonEditorProps) {
    const textContent = typeof content === 'string' ? content : (content?.text || '');
    
    const handleTextChange = (value: string) => {
        onContentChange({ text: value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Written Lesson</CardTitle>
                <CardDescription>Write the content for this lesson using the rich text editor below.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>Lesson Content</Label>
                    <RichTextEditor
                        placeholder="Write your lesson content here..."
                        value={textContent}
                        onChange={handleTextChange}
                    />
                </div>
            </CardContent>
        </Card>
    )
}
