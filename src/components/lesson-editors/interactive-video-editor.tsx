
'use client';

import { useState }from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from '../ui/button';
import { PlusCircle, Trash2, HelpCircle, Info, MoveRight } from 'lucide-react';
import { Slider } from '../ui/slider';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

type InteractionType = 'quiz' | 'info' | 'jump';
interface Interaction {
    id: string;
    time: number;
    type: InteractionType;
    title: string;
    content: any;
}

interface InteractiveVideoEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

export function InteractiveVideoEditor({ content, onContentChange }: InteractiveVideoEditorProps) {
    const [videoUrl, setVideoUrl] = useState(content?.videoUrl || '');
    const [duration, setDuration] = useState(content?.duration || 300); // Default 5 mins
    const [interactions, setInteractions] = useState<Interaction[]>(content?.interactions || []);
    const [selectedInteraction, setSelectedInteraction] = useState<Interaction | null>(null);

    const updateContent = (updates: any) => {
        onContentChange({ videoUrl, duration, interactions, ...updates });
    };

    const addInteraction = (type: InteractionType) => {
        const newInteraction: Interaction = {
            id: `interaction-${Date.now()}`,
            time: Math.floor(duration / 2),
            type,
            title: 'New Interaction',
            content: {}
        };
        const newInteractions = [...interactions, newInteraction];
        setInteractions(newInteractions);
        updateContent({ interactions: newInteractions });
    };
    
    const updateInteractionTime = (id: string, time: number[]) => {
        const newInteractions = interactions.map(i => i.id === id ? {...i, time: time[0]} : i).sort((a, b) => a.time - b.time);
        setInteractions(newInteractions);
        updateContent({ interactions: newInteractions });
    };
    
    const deleteInteraction = (id: string) => {
        const newInteractions = interactions.filter(i => i.id !== id);
        setInteractions(newInteractions);
        updateContent({ interactions: newInteractions });
        setSelectedInteraction(null);
    }
    
    const renderInteractionIcon = (type: InteractionType) => {
        switch(type) {
            case 'quiz': return <HelpCircle className="h-5 w-5 text-blue-500" />;
            case 'info': return <Info className="h-5 w-5 text-green-500" />;
            case 'jump': return <MoveRight className="h-5 w-5 text-purple-500" />;
        }
    };


    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Interactive Video Setup</CardTitle>
                    <CardDescription>Provide the video URL and set its total duration.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="video-url">Video URL</Label>
                        <Input
                            id="video-url"
                            placeholder="https://www.youtube.com/watch?v=..."
                            value={videoUrl}
                            onChange={e => {
                                setVideoUrl(e.target.value);
                                updateContent({ videoUrl: e.target.value });
                            }}
                        />
                    </div>
                     {videoUrl && (
                        <div className="aspect-video bg-muted rounded-lg border flex items-center justify-center">
                            <p className="text-muted-foreground text-sm">Video preview would be shown here.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Interaction Timeline</CardTitle>
                    <CardDescription>Add points on the timeline where the video will pause for an interaction.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div className="flex justify-end gap-2">
                         <Button variant="outline" size="sm" onClick={() => addInteraction('quiz')}><PlusCircle className="mr-2 h-4 w-4"/>Add Quiz</Button>
                         <Button variant="outline" size="sm" onClick={() => addInteraction('info')}><PlusCircle className="mr-2 h-4 w-4"/>Add Info</Button>
                         <Button variant="outline" size="sm" onClick={() => addInteraction('jump')}><PlusCircle className="mr-2 h-4 w-4"/>Add Jump</Button>
                     </div>
                     <div className="relative p-4">
                        <div className="relative h-2 bg-muted rounded-full">
                            {interactions.map(inter => (
                                <Popover key={inter.id} onOpenChange={(open) => !open && setSelectedInteraction(null)}>
                                    <PopoverTrigger asChild>
                                         <button
                                            key={inter.id}
                                            className="absolute -top-2 transform -translate-x-1/2 cursor-pointer p-1 bg-background rounded-full border-2 border-primary"
                                            style={{ left: `${(inter.time / duration) * 100}%` }}
                                            onClick={() => setSelectedInteraction(inter)}
                                        >
                                            {renderInteractionIcon(inter.type)}
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent>
                                        <div className="space-y-2">
                                            <h4 className="font-semibold">{inter.title}</h4>
                                            <p className="text-sm text-muted-foreground">Type: {inter.type} at {formatTime(inter.time)}</p>
                                            <Button variant="destructive" size="sm" onClick={() => deleteInteraction(inter.id)}>Delete</Button>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            ))}
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground mt-2">
                            <span>00:00</span>
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {selectedInteraction && (
                <Card key={selectedInteraction.id} className="border-primary">
                    <CardHeader>
                        <CardTitle>Editing Interaction: <span className="text-primary">{selectedInteraction.title}</span></CardTitle>
                        <CardDescription>Adjust the time and content for this interaction point.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label>Timestamp: {formatTime(selectedInteraction.time)}</Label>
                            <Slider 
                                value={[selectedInteraction.time]}
                                max={duration}
                                step={1}
                                onValueChange={(value) => updateInteractionTime(selectedInteraction.id, value)}
                            />
                        </div>
                        <div>
                            <p className="text-sm font-medium">Interaction specific editor for a "{selectedInteraction.type}" would go here.</p>
                        </div>
                    </CardContent>
                </Card>
            )}

        </div>
    )
}
