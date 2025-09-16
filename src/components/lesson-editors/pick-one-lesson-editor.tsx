
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusCircle, Trash2 } from "lucide-react";
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { ScrollArea } from '../ui/scroll-area';

interface QuestionOption {
    id: string;
    text: string;
}

interface PickOneLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function PickOneLessonEditor({ content, onContentChange }: PickOneLessonEditorProps) {
    const [question, setQuestion] = useState(content?.question || 'What is the capital of France?');
    const [options, setOptions] = useState<QuestionOption[]>(content?.options || [
        { id: 'opt1', text: 'Paris' },
        { id: 'opt2', text: 'London' },
        { id: 'opt3', text: 'Berlin' },
    ]);
    const [correctOptionId, setCorrectOptionId] = useState(content?.correctOptionId || 'opt1');

    const updateContent = (updates: any) => {
        onContentChange({ question, options, correctOptionId, ...updates });
    };

    const addOption = () => {
        const newOption: QuestionOption = { id: `opt-${Date.now()}`, text: 'New Option' };
        const newOptions = [...options, newOption];
        setOptions(newOptions);
        updateContent({ options: newOptions });
    };

    const updateOptionText = (id: string, text: string) => {
        const newOptions = options.map(o => o.id === id ? { ...o, text } : o);
        setOptions(newOptions);
        updateContent({ options: newOptions });
    };

    const deleteOption = (id: string) => {
        const newOptions = options.filter(o => o.id !== id);
        if (correctOptionId === id) {
            const newCorrectId = newOptions[0]?.id || '';
            setCorrectOptionId(newCorrectId);
            updateContent({ options: newOptions, correctOptionId: newCorrectId });
        } else {
            setOptions(newOptions);
            updateContent({ options: newOptions });
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Pick One Quiz Editor</CardTitle>
                <CardDescription>Create a multiple-choice question where only one answer is correct.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="pick-one-question">Question</Label>
                    <Input
                        id="pick-one-question"
                        value={question}
                        onChange={e => {
                            setQuestion(e.target.value);
                            updateContent({ question: e.target.value });
                        }}
                    />
                </div>
                <div className="space-y-4">
                    <Label>Options (select the correct answer)</Label>
                    <ScrollArea className="h-64 pr-4">
                        <RadioGroup 
                            value={correctOptionId} 
                            onValueChange={(id) => {
                                setCorrectOptionId(id);
                                updateContent({ correctOptionId: id });
                            }}
                            className="space-y-3"
                        >
                            {options.map(opt => (
                                <div key={opt.id} className="flex items-center gap-3">
                                    <RadioGroupItem value={opt.id} id={`radio-${opt.id}`} />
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
                        </RadioGroup>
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
