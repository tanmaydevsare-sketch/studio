
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

interface FillBlanksLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function FillBlanksLessonEditor({ content, onContentChange }: FillBlanksLessonEditorProps) {
    
    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onContentChange({ text: e.target.value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Fill in the Blanks Editor</CardTitle>
                <CardDescription>
                    Create a sentence or paragraph with blanks for students to fill in. 
                    Use double square brackets, like [[this]], to denote a blank. The word inside is the answer.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <Label htmlFor="fill-blanks-text">Text with Blanks</Label>
                    <Textarea 
                        id="fill-blanks-text"
                        value={content?.text || ''}
                        onChange={handleTextChange}
                        placeholder="e.g., The capital of France is [[Paris]]."
                        className="min-h-[200px]"
                    />
                </div>
                 <p className="text-xs text-muted-foreground pt-2">The interactive experience for this lesson type is not yet implemented, but this editor saves the structure.</p>
            </CardContent>
        </Card>
    );
}
