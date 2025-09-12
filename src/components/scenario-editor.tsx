
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  MousePointerClick,
  SlidersHorizontal,
  Variable,
  PlusCircle,
  CircleDot,
  Trash2,
  Code,
  ToggleRight,
  Settings2,
  Zap,
  LayoutTemplate,
  Layers,
  RectangleHorizontal,
  Type,
  Video,
  Image as ImageIcon
} from 'lucide-react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { Textarea } from './ui/textarea';

const initialSceneObjects = {
    'title': { id: 'title', type: 'Text', name: 'Title', content: 'Scenario: Customer Complaint' },
    'description': { id: 'description', type: 'Text', name: 'Description', content: 'A customer is upset that their package is late. What is the first thing you should do?' },
    'option-a': { id: 'option-a', type: 'Button', name: "Button: 'option-a'", content: 'Apologize and empathize' },
    'option-b': { id: 'option-b', type: 'Button', name: "Button: 'option-b'", content: "Explain why it's late" },
};


const objectIcons: { [key: string]: React.ElementType } = {
    'Text': Type,
    'Button': RectangleHorizontal,
    'Image': ImageIcon,
    'Video': Video,
}

export function ScenarioEditor() {
  const [sceneObjects, setSceneObjects] = useState(initialSceneObjects);
  const [selectedObjectId, setSelectedObjectId] = useState('option-a');
  
  const selectedObject = sceneObjects[selectedObjectId as keyof typeof sceneObjects] || null;

  const handleObjectChange = (id: string, newContent: string) => {
    setSceneObjects(prev => ({
        ...prev,
        [id]: {
            ...prev[id as keyof typeof prev],
            content: newContent
        }
    }));
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-[75vh] w-full text-sm">
        {/* Left Panel */}
        <div className="col-span-2 flex flex-col gap-4">
            <Card className="flex-1 flex flex-col">
                <CardHeader className="p-2 border-b">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2"><LayoutTemplate className="h-4 w-4" /> Timeline / Slides</CardTitle>
                </CardHeader>
                <CardContent className="p-2 flex-1">
                    <ScrollArea className="h-full">
                        <div className="space-y-2">
                             <div className="border-2 border-primary rounded-md p-2 cursor-pointer bg-primary/10">
                                <p className="text-xs font-medium truncate">1.1 Welcome Screen</p>
                            </div>
                            <div className="border rounded-md p-2 cursor-pointer hover:bg-accent hover:border-primary/50">
                                <p className="text-xs font-medium truncate">1.2 Correct Path</p>
                            </div>
                            <div className="border rounded-md p-2 cursor-pointer hover:bg-accent hover:border-primary/50">
                                <p className="text-xs font-medium truncate">1.3 Incorrect Path</p>
                            </div>
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
            <Card className="flex-1 flex flex-col">
                 <CardHeader className="p-2 border-b">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2"><Layers className="h-4 w-4" /> Layers / Objects</CardTitle>
                </CardHeader>
                <CardContent className="p-2 flex-1">
                   <ScrollArea className="h-full">
                       <div className="space-y-1">
                           {Object.values(sceneObjects).map(obj => {
                               const Icon = objectIcons[obj.type] || CircleDot;
                               return (
                                   <div 
                                        key={obj.id} 
                                        onClick={() => setSelectedObjectId(obj.id)}
                                        className={cn("flex items-center gap-2 p-1.5 rounded-md cursor-pointer text-xs", selectedObjectId === obj.id ? 'bg-accent font-semibold' : 'hover:bg-accent/50')}
                                    >
                                        <Icon className="h-3 w-3 flex-shrink-0" />
                                        <span className="truncate flex-1">{obj.name}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 opacity-0 group-hover:opacity-100"><Trash2 className="h-3 w-3" /></Button>
                                   </div>
                               );
                           })}
                       </div>
                   </ScrollArea>
                </CardContent>
            </Card>
        </div>

        {/* Center Canvas */}
        <div className="col-span-7 bg-muted/30 rounded-lg flex items-center justify-center p-4">
           <div className="bg-background w-full max-w-lg aspect-video rounded-md shadow-lg flex flex-col items-center justify-center text-center p-8 border">
                <div 
                    className={cn("w-full cursor-pointer p-1 rounded-md", selectedObjectId === 'title' && 'ring-1 ring-primary')}
                    onClick={() => setSelectedObjectId('title')}
                >
                    <h3 className="font-bold text-xl mb-2 text-foreground">{sceneObjects.title.content}</h3>
                </div>
                <div 
                    className={cn("w-full cursor-pointer p-1 rounded-md", selectedObjectId === 'description' && 'ring-1 ring-primary')}
                    onClick={() => setSelectedObjectId('description')}
                >
                    <p className="text-base mb-6 text-muted-foreground">{sceneObjects.description.content}</p>
                </div>
                <div className="w-full space-y-2">
                    <Button 
                        size="lg" 
                        className={cn("w-full", selectedObjectId === 'option-a' && 'ring-2 ring-primary ring-offset-2')}
                        onClick={() => setSelectedObjectId('option-a')}
                    >
                        {sceneObjects['option-a'].content}
                    </Button>
                    <Button 
                        size="lg" 
                        variant="outline" 
                        className={cn("w-full", selectedObjectId === 'option-b' && 'ring-2 ring-primary ring-offset-2')}
                        onClick={() => setSelectedObjectId('option-b')}
                    >
                        {sceneObjects['option-b'].content}
                    </Button>
                </div>
           </div>
        </div>

        {/* Right Panel - Inspector */}
        <div className="col-span-3">
             <Card className="h-full">
                <CardHeader className="p-2 border-b">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2"><Settings2 className="h-4 w-4" /> Inspector</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                    <ScrollArea className="h-full">
                    {selectedObject ? (
                        <div className="space-y-4">
                            <div>
                                <Label className="text-xs text-muted-foreground">Selected Object</Label>
                                <p className="font-semibold">{selectedObject.name}</p>
                            </div>
                            <Separator />

                            { (selectedObject.type === 'Text' || selectedObject.type === 'Button') &&
                                <div className="space-y-2">
                                    <Label htmlFor="content-input" className="text-xs font-semibold">Content</Label>
                                    <Textarea id="content-input" value={selectedObject.content} onChange={(e) => handleObjectChange(selectedObject.id, e.target.value)} />
                                </div>
                            }
                            
                            <div className="space-y-2">
                                <h4 className="text-xs font-semibold">Transform</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <Label htmlFor="pos-x" className="text-xs">X</Label>
                                        <Input id="pos-x" defaultValue={120} />
                                    </div>
                                    <div>
                                        <Label htmlFor="pos-y" className="text-xs">Y</Label>
                                        <Input id="pos-y" defaultValue={80} />
                                    </div>
                                     <div>
                                        <Label htmlFor="size-w" className="text-xs">W</Label>
                                        <Input id="size-w" defaultValue={200} />
                                    </div>
                                     <div>
                                        <Label htmlFor="size-h" className="text-xs">H</Label>
                                        <Input id="size-h" defaultValue={40} />
                                    </div>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2 text-xs"><Zap className="h-4 w-4"/> Triggers</h4>
                                <Card className="bg-muted/50 text-xs">
                                    <CardContent className="p-2">
                                        <div className="space-y-2">
                                            <div className="bg-background p-2 rounded-md border">
                                                <p className="font-semibold">Jump to slide</p>
                                                <div className="text-muted-foreground">Target: <Badge variant="secondary" className="font-mono">1.2 Correct Path</Badge></div>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm" className="w-full mt-2"><PlusCircle className="mr-2 h-3 w-3"/> Add Trigger</Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground py-10">
                            <p>Select an object on the canvas to edit its properties.</p>
                        </div>
                    )}
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
