
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

interface TextLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function TextLessonEditor({ content, onContentChange }: TextLessonEditorProps) {
    const textContent = typeof content === 'string' ? content : (content?.text || '');
    
    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onContentChange({ text: e.target.value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Text Lesson</CardTitle>
                <CardDescription>Write the content for this text-based lesson. You can use Markdown for formatting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="text-content">Lesson Content</Label>
                    <Textarea 
                        id="text-content"
                        placeholder="Write your lesson content here..."
                        value={textContent}
                        onChange={handleTextChange}
                        className="min-h-[40vh]"
                    />
                </div>
            </CardContent>
        </Card>
    )
}
