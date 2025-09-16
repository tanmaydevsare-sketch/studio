
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusCircle, Trash2 } from "lucide-react";
import { Checkbox } from '../ui/checkbox';
import { ScrollArea } from '../ui/scroll-area';

interface QuestionOption {
    id: string;
    text: string;
    isCorrect: boolean;
}

interface PickManyLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function PickManyLessonEditor({ content, onContentChange }: PickManyLessonEditorProps) {
    const [question, setQuestion] = useState(content?.question || 'Which of the following are prime numbers?');
    const [options, setOptions] = useState<QuestionOption[]>(content?.options || [
        { id: 'opt1', text: '2', isCorrect: true },
        { id: 'opt2', text: '4', isCorrect: false },
        { id: 'opt3', text: '7', isCorrect: true },
    ]);

    const updateContent = (updates: any) => {
        onContentChange({ question, options, ...updates });
    };

    const addOption = () => {
        const newOption: QuestionOption = { id: `opt-${Date.now()}`, text: 'New Option', isCorrect: false };
        const newOptions = [...options, newOption];
        setOptions(newOptions);
        updateContent({ options: newOptions });
    };

    const updateOptionText = (id: string, text: string) => {
        const newOptions = options.map(o => o.id === id ? { ...o, text } : o);
        setOptions(newOptions);
        updateContent({ options: newOptions });
    };

    const setCorrectness = (id: string, isCorrect: boolean) => {
        const newOptions = options.map(o => o.id === id ? { ...o, isCorrect } : o);
        setOptions(newOptions);
        updateContent({ options: newOptions });
    };

    const deleteOption = (id: string) => {
        const newOptions = options.filter(o => o.id !== id);
        setOptions(newOptions);
        updateContent({ options: newOptions });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Pick Many Quiz Editor</CardTitle>
                <CardDescription>Create a multiple-response question where students must select all correct answers.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="pick-many-question">Question</Label>
                    <Input
                        id="pick-many-question"
                        value={question}
                        onChange={e => {
                            setQuestion(e.target.value);
                            updateContent({ question: e.target.value });
                        }}
                    />
                </div>
                <div className="space-y-4">
                    <Label>Options (check all correct answers)</Label>
                    <ScrollArea className="h-64 pr-4">
                        <div className="space-y-3">
                            {options.map(opt => (
                                <div key={opt.id} className="flex items-center gap-3">
                                    <Checkbox
                                        id={`check-${opt.id}`}
                                        checked={opt.isCorrect}
                                        onCheckedChange={(checked) => setCorrectness(opt.id, !!checked)}
                                    />
                                    <Input
                                        value={opt.text}
                                        onChange={(e) => updateOptionText(opt.id, e.target.value)}
                                        className="flex-1"
                                    />
                                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => deleteOption(opt.id)} disabled={options.length <= 1}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>
                 <Button variant="outline" onClick={addOption}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Option
                </Button>
                 <p className="text-xs text-muted-foreground pt-2">The editor for this lesson type is a placeholder. The interactive experience is not yet implemented.</p>
            </CardContent>
        </Card>
    );
}
