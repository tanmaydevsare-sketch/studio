
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

interface NumericEntryLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function NumericEntryLessonEditor({ content, onContentChange }: NumericEntryLessonEditorProps) {

    const handleQuestionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onContentChange({ ...content, question: e.target.value });
    };

    const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onContentChange({ ...content, answer: e.target.value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Numeric Entry Editor</CardTitle>
                <CardDescription>Ask a question that requires a single numeric answer.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="numeric-question">Question</Label>
                    <Textarea 
                        id="numeric-question"
                        value={content?.question || ''}
                        onChange={handleQuestionChange}
                        placeholder="e.g., What is 2 + 2?"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="numeric-answer">Answer</Label>
                    <Input 
                        id="numeric-answer"
                        type="number"
                        value={content?.answer || ''}
                        onChange={handleAnswerChange}
                        placeholder="e.g., 4"
                    />
                </div>
                 <p className="text-xs text-muted-foreground pt-2">The interactive experience for this lesson type is not yet implemented, but this editor saves the structure.</p>
            </CardContent>
        </Card>
    );
}
