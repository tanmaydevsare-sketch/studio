
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { RichTextEditor } from '../rich-text-editor';
import 'react-quill/dist/quill.snow.css';

interface TextLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function TextLessonEditor({ content, onContentChange }: TextLessonEditorProps) {
    const textContent = typeof content === 'string' ? content : (content?.text || '');
    
    const handleTextChange = (value: string) => {
        onContentChange({ text: value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Text Lesson</CardTitle>
                <CardDescription>Write the content for this text-based lesson using the rich text editor below.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="text-content">Lesson Content</Label>
                    <RichTextEditor
                        id="text-content"
                        placeholder="Write your lesson content here..."
                        value={textContent}
                        onChange={handleTextChange}
                    />
                </div>
            </CardContent>
        </Card>
    )
}
