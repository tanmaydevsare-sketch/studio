
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusCircle, Trash2, GripVertical } from "lucide-react";
import { ScrollArea } from '../ui/scroll-area';

interface MatchPair {
    id: string;
    prompt: string;
    answer: string;
}

interface MatchingLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function MatchingLessonEditor({ content, onContentChange }: MatchingLessonEditorProps) {
    const [pairs, setPairs] = useState<MatchPair[]>(content?.pairs || []);

    const updateContent = (newPairs: MatchPair[]) => {
        setPairs(newPairs);
        onContentChange({ ...content, pairs: newPairs });
    };

    const addPair = () => {
        const newPair: MatchPair = {
            id: `pair-${Date.now()}`,
            prompt: 'Item A',
            answer: 'Matching Item B'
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
                    <CardTitle>Matching Activity Builder</CardTitle>
                    <CardDescription>Create a matching activity where students connect prompts to the correct answers.</CardDescription>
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
                                {pairs.map((pair) => (
                                    <div key={pair.id} className="flex items-center gap-2 p-2 border rounded-lg bg-muted/50">
                                        <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2 items-center">
                                            <div className="space-y-1">
                                                <Label htmlFor={`prompt-${pair.id}`} className="text-xs">Prompt</Label>
                                                <Input 
                                                    id={`prompt-${pair.id}`}
                                                    value={pair.prompt}
                                                    onChange={e => updatePair(pair.id, 'prompt', e.target.value)}
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor={`answer-${pair.id}`} className="text-xs">Answer</Label>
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
             <p className="text-xs text-muted-foreground pt-2">The editor for this lesson type is a placeholder. The interactive experience is not yet implemented.</p>
        </div>
    )
}
