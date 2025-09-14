
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusCircle, Trash2, GripVertical, ArrowRight } from "lucide-react";
import { ScrollArea } from '../ui/scroll-area';

interface MatchPair {
    id: string;
    prompt: string; // The draggable item
    answer: string; // The drop target
}

interface DragDropLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function DragDropLessonEditor({ content, onContentChange }: DragDropLessonEditorProps) {
    const [pairs, setPairs] = useState<MatchPair[]>(content?.pairs || []);

    const updateContent = (newPairs: MatchPair[]) => {
        setPairs(newPairs);
        onContentChange({ ...content, pairs: newPairs });
    };

    const addPair = () => {
        const newPair: MatchPair = {
            id: `pair-${Date.now()}`,
            prompt: 'Draggable Item',
            answer: 'Matching Target'
        };
        updateContent([...pairs, newPair]);
    };

    const updatePair = (id: string, field: 'prompt' | 'answer', text: string) => {
        const newPairs = pairs.map(p => p.id === id ? { ...p, [field]: text } : p);
        updateContent(newPairs);
    };

    const deletePair = (id: string) => {
        updateContent(pairs.filter(p => p.id !== id));
    };


    return (
         <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>Drag & Drop Activity Builder</CardTitle>
                    <CardDescription>Create a matching activity where students drag prompts to the correct answers.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button onClick={addPair} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Matching Pair
                    </Button>
                </CardContent>
            </Card>

            {pairs.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Matching Pairs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[40vh] pr-4">
                            <div className="space-y-4">
                                {pairs.map((pair, index) => (
                                    <div key={pair.id} className="flex items-center gap-2 p-2 border rounded-lg bg-muted/50">
                                        <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2 items-center">
                                            <div className="space-y-1">
                                                <Label htmlFor={`prompt-${pair.id}`} className="text-xs">Prompt (Draggable)</Label>
                                                <Input 
                                                    id={`prompt-${pair.id}`}
                                                    value={pair.prompt}
                                                    onChange={e => updatePair(pair.id, 'prompt', e.target.value)}
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor={`answer-${pair.id}`} className="text-xs">Answer (Target)</Label>
                                                <Input 
                                                    id={`answer-${pair.id}`}
                                                    value={pair.answer}
                                                    onChange={e => updatePair(pair.id, 'answer', e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="icon" onClick={() => deletePair(pair.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
