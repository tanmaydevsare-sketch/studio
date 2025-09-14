
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { PlusCircle, Trash2, FlipHorizontal } from "lucide-react";
import { Textarea } from '../ui/textarea';

interface Flashcard {
    id: string;
    front: string;
    back: string;
}

interface FlashcardLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function FlashcardLessonEditor({ content, onContentChange }: FlashcardLessonEditorProps) {
    const [cards, setCards] = useState<Flashcard[]>(content?.cards || []);

    const updateContent = (newCards: Flashcard[]) => {
        setCards(newCards);
        onContentChange({ ...content, cards: newCards });
    };

    const addCard = () => {
        const newCard: Flashcard = {
            id: `card-${Date.now()}`,
            front: 'Front of card',
            back: 'Back of card'
        };
        updateContent([...cards, newCard]);
    };

    const updateCard = (id: string, side: 'front' | 'back', text: string) => {
        const newCards = cards.map(c => c.id === id ? { ...c, [side]: text } : c);
        updateContent(newCards);
    };

    const deleteCard = (id: string) => {
        updateContent(cards.filter(c => c.id !== id));
    };

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>Flashcard Deck Builder</CardTitle>
                    <CardDescription>Create a set of flashcards for students to study.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button onClick={addCard} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Flashcard
                    </Button>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cards.map(card => (
                    <Card key={card.id} className="relative group flex flex-col">
                        <Button 
                            variant="destructive" 
                            size="icon" 
                            className="absolute -top-3 -right-3 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                            onClick={() => deleteCard(card.id)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                        <CardContent className="p-4 space-y-3 flex-grow flex flex-col">
                            <div className="space-y-1 flex-grow flex flex-col">
                                <Label htmlFor={`front-${card.id}`}>Front</Label>
                                <Textarea 
                                    id={`front-${card.id}`}
                                    value={card.front}
                                    onChange={e => updateCard(card.id, 'front', e.target.value)}
                                    className="min-h-24 flex-grow"
                                />
                            </div>
                             <div className="space-y-1 flex-grow flex flex-col">
                                <Label htmlFor={`back-${card.id}`}>Back</Label>
                                <Textarea 
                                    id={`back-${card.id}`}
                                    value={card.back}
                                    onChange={e => updateCard(card.id, 'back', e.target.value)}
                                    className="min-h-24 flex-grow"
                                />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
