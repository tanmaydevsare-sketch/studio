

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusCircle, Trash2, GripVertical } from "lucide-react";
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { ScrollArea } from '../ui/scroll-area';

interface QuizQuestion {
    id: string;
    question: string;
    options: { id: string; text: string; }[];
    correctOptionId: string;
}

interface QuizLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function QuizLessonEditor({ content, onContentChange }: QuizLessonEditorProps) {
    const [questions, setQuestions] = useState<QuizQuestion[]>(content?.questions || []);

    const updateContent = (newQuestions: QuizQuestion[]) => {
        setQuestions(newQuestions);
        onContentChange({ ...content, questions: newQuestions });
    };

    const addQuestion = () => {
        const newQuestionId = `q-${Date.now()}`;
        const newOption1Id = `o-1-${Date.now()}`;
        const newOption2Id = `o-2-${Date.now()}`;
        const newQuestion: QuizQuestion = {
            id: newQuestionId,
            question: 'New Question',
            options: [
                { id: newOption1Id, text: 'Correct Answer' },
                { id: newOption2Id, text: 'Wrong Answer' },
            ],
            correctOptionId: newOption1Id
        };
        updateContent([...questions, newQuestion]);
    };
    
    const deleteQuestion = (questionId: string) => {
        updateContent(questions.filter(q => q.id !== questionId));
    };
    
    const updateQuestionText = (questionId: string, text: string) => {
        const newQuestions = questions.map(q => q.id === questionId ? { ...q, question: text } : q);
        updateContent(newQuestions);
    };

    const addOption = (questionId: string) => {
        const newQuestions = questions.map(q => {
            if (q.id === questionId) {
                const newOption = { id: `o-${Date.now()}`, text: 'New Option' };
                return { ...q, options: [...q.options, newOption] };
            }
            return q;
        });
        updateContent(newQuestions);
    };

    const deleteOption = (questionId: string, optionId: string) => {
        const newQuestions = questions.map(q => {
            if (q.id === questionId) {
                const newOptions = q.options.filter(o => o.id !== optionId);
                // If the deleted option was the correct one, reset it to the first option
                const correctOptionExists = newOptions.some(o => o.id === q.correctOptionId);
                const newCorrectOptionId = correctOptionExists ? q.correctOptionId : (newOptions[0]?.id || '');
                return { ...q, options: newOptions, correctOptionId: newCorrectOptionId };
            }
            return q;
        });
        updateContent(newQuestions);
    };

    const updateOptionText = (questionId: string, optionId: string, text: string) => {
        const newQuestions = questions.map(q => q.id === questionId ? {
            ...q,
            options: q.options.map(o => o.id === optionId ? { ...o, text } : o)
        } : q);
        updateContent(newQuestions);
    };

    const setCorrectOption = (questionId: string, optionId: string) => {
        const newQuestions = questions.map(q => q.id === questionId ? { ...q, correctOptionId: optionId } : q);
        updateContent(newQuestions);
    };

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>Quiz Builder (Legacy)</CardTitle>
                    <CardDescription>This component is deprecated. Use "Pick One" or "Pick Many" instead.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button onClick={addQuestion} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Question
                    </Button>
                </CardContent>
            </Card>
            
            <ScrollArea className="h-[60vh]">
                <div className="space-y-6 pr-4">
                    {questions.map((q, qIndex) => (
                        <Card key={q.id}>
                            <CardHeader className="flex flex-row items-start gap-4">
                            <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab" />
                            <div className="flex-1 space-y-1.5">
                                <Label htmlFor={`q-${q.id}-text`}>Question {qIndex + 1}</Label>
                                    <Input
                                        id={`q-${q.id}-text`}
                                        value={q.question}
                                        onChange={(e) => updateQuestionText(q.id, e.target.value)}
                                        className="text-base"
                                    />
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => deleteQuestion(q.id)}>
                                    <Trash2 className="h-4 w-4" />
                            </Button>
                            </CardHeader>
                            <CardContent className="pl-16 space-y-4">
                                <Label>Options (select the correct answer)</Label>
                                <RadioGroup value={q.correctOptionId} onValueChange={(optionId) => setCorrectOption(q.id, optionId)}>
                                    {q.options.map(opt => (
                                        <div key={opt.id} className="flex items-center gap-2">
                                            <RadioGroupItem value={opt.id} id={`opt-${opt.id}`} />
                                            <Input
                                                value={opt.text}
                                                onChange={(e) => updateOptionText(q.id, opt.id, e.target.value)}
                                                className="flex-1"
                                            />
                                            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => deleteOption(q.id, opt.id)} disabled={q.options.length <= 1}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </RadioGroup>
                                <Button variant="outline" size="sm" onClick={() => addOption(q.id)}>
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Option
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </ScrollArea>
        </div>
    )
}
