
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { PlusCircle, Trash2, Bot, User } from "lucide-react";

interface Character {
    id: string;
    name: string;
    isAI: boolean;
}

interface RoleplayLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function RoleplayLessonEditor({ content, onContentChange }: RoleplayLessonEditorProps) {
    const [scenario, setScenario] = useState(content?.scenario || 'A customer is asking for a refund.');
    const [characters, setCharacters] = useState<Character[]>(content?.characters || [
        { id: 'char-1', name: 'Support Agent', isAI: false },
        { id: 'char-2', name: 'Customer', isAI: true },
    ]);
    const [initialPrompt, setInitialPrompt] = useState(content?.initialPrompt || "I'm not happy with my purchase. I want a refund.");

    const updateContent = (updates: any) => {
        onContentChange({ ...content, ...updates });
    };

    const addCharacter = () => {
        const newChar: Character = {
            id: `char-${Date.now()}`,
            name: 'New Character',
            isAI: false
        };
        const newCharacters = [...characters, newChar];
        setCharacters(newCharacters);
        updateContent({ characters: newCharacters });
    };

    const updateCharacter = (id: string, name: string) => {
        const newCharacters = characters.map(c => c.id === id ? { ...c, name } : c);
        setCharacters(newCharacters);
        updateContent({ characters: newCharacters });
    };
    
    const deleteCharacter = (id: string) => {
        const newCharacters = characters.filter(c => c.id !== id);
        setCharacters(newCharacters);
        updateContent({ characters: newCharacters });
    }

    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>Chat Roleplay Builder</CardTitle>
                    <CardDescription>Set up a chat-based roleplaying scenario for students to practice conversations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="scenario-desc">Scenario Description</Label>
                        <Textarea 
                            id="scenario-desc"
                            value={scenario}
                            onChange={e => {
                                setScenario(e.target.value);
                                updateContent({ scenario: e.target.value });
                            }}
                            placeholder="Briefly describe the situation for the student."
                        />
                    </div>
                     <div>
                        <Label htmlFor="initial-prompt">AI's Opening Line</Label>
                        <Textarea 
                            id="initial-prompt"
                             value={initialPrompt}
                            onChange={e => {
                                setInitialPrompt(e.target.value);
                                updateContent({ initialPrompt: e.target.value });
                            }}
                            placeholder="What does the AI say to start the conversation?"
                        />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Characters</CardTitle>
                    <CardDescription>Define the characters in this roleplay. One must be controlled by the user, the others by AI.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {characters.map(char => (
                         <div key={char.id} className="flex items-center gap-2 p-2 border rounded-lg">
                             <div className="p-2 bg-muted rounded-md">
                                 {char.isAI ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                             </div>
                             <Input
                                value={char.name}
                                onChange={e => updateCharacter(char.id, e.target.value)}
                                className="flex-1"
                             />
                             <Button variant="ghost" size="icon" onClick={() => deleteCharacter(char.id)} disabled={characters.length <= 2}>
                                 <Trash2 className="h-4 w-4" />
                             </Button>
                         </div>
                    ))}
                    <Button variant="outline" onClick={addCharacter}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Character
                    </Button>
                     <p className="text-xs text-muted-foreground pt-2">Note: For now, the roleplay simulator is a placeholder. This editor defines the structure for future AI implementation.</p>
                </CardContent>
            </Card>
        </div>
    )
}
