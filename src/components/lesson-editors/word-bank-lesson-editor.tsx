
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

interface WordBankLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function WordBankLessonEditor({ content, onContentChange }: WordBankLessonEditorProps) {
    
    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onContentChange({ ...content, text: e.target.value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Word Bank Editor</CardTitle>
                <CardDescription>
                    Create text with blanks and provide a bank of words for students to drag into place. 
                    Use [[blank]] for blanks and provide the bank words separated by commas.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="word-bank-text">Text with Blanks</Label>
                    <Textarea 
                        id="word-bank-text"
                        value={content?.text || ''}
                        onChange={handleTextChange}
                        placeholder="e.g., The [[animal]] jumped over the moon."
                        className="min-h-[150px]"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="word-bank-words">Word Bank (comma-separated)</Label>
                    <Textarea 
                        id="word-bank-words"
                        value={content?.words || ''}
                        onChange={e => onContentChange({...content, words: e.target.value})}
                        placeholder="e.g., cow, dog, cat"
                    />
                </div>
                 <p className="text-xs text-muted-foreground pt-2">The interactive experience for this lesson type is not yet implemented, but this editor saves the structure.</p>
            </CardContent>
        </Card>
    );
}
