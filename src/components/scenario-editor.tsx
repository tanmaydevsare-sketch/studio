
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Zap
} from 'lucide-react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

const tools = [
  { name: 'Button', icon: MousePointerClick },
  { name: 'Slider', icon: SlidersHorizontal },
  { name: 'Hotspot', icon: CircleDot },
  { name: 'Input Field', icon: Code },
  { name: 'Dial', icon: ToggleRight },
];

export function ScenarioEditor() {
  const [selectedObject, setSelectedObject] = useState({ id: 'option-a', name: "Button: 'option-a'", text: 'Apologize and empathize' });

  const sceneObjects = {
    'title': { id: 'title', name: 'Title Text', text: 'Scenario: Customer Complaint' },
    'description': { id: 'description', name: 'Description Text', text: 'A customer is upset that their package is late. What is the first thing you should do?' },
    'option-a': { id: 'option-a', name: "Button: 'option-a'", text: 'Apologize and empathize' },
    'option-b': { id: 'option-b', name: "Button: 'option-b'", text: "Explain why it's late" },
  };

  const handleSelectObject = (objectId: string) => {
    // @ts-ignore
    setSelectedObject(sceneObjects[objectId]);
  };

  return (
    <div className="flex flex-col h-[75vh] w-full border rounded-lg bg-muted/20 text-sm">
      <div className="flex-1 grid grid-cols-12 gap-2 p-2 min-h-0">
        {/* Slides/Pages Panel */}
        <div className="col-span-2 bg-background rounded-md p-2 flex flex-col shadow-sm">
          <h4 className="font-semibold text-sm mb-2 px-1">Slides</h4>
          <ScrollArea className="flex-1 -mx-2">
            <div className="space-y-2 px-2">
                <div className="border-2 border-primary rounded-md p-2 cursor-pointer bg-primary/10">
                    <p className="text-xs font-medium truncate">1.1 Welcome Screen</p>
                </div>
                <div className="border rounded-md p-2 cursor-pointer hover:bg-accent hover:border-primary/50">
                    <p className="text-xs font-medium truncate">1.2 First Choice</p>
                </div>
                 <div className="border rounded-md p-2 cursor-pointer hover:bg-accent hover:border-primary/50">
                    <p className="text-xs font-medium truncate">1.3 Correct Path</p>
                </div>
                 <div className="border rounded-md p-2 cursor-pointer hover:bg-accent hover:border-primary/50">
                    <p className="text-xs font-medium truncate">1.4 Incorrect Path</p>
                </div>
            </div>
          </ScrollArea>
           <Button variant="outline" size="sm" className="mt-2"><PlusCircle className="mr-2 h-4 w-4"/> Add Slide</Button>
        </div>

        {/* Main Canvas */}
        <div className="col-span-7 bg-white dark:bg-zinc-900 rounded-md flex items-center justify-center relative shadow-inner overflow-hidden">
           <div className="w-full h-full p-8 bg-[radial-gradient(hsl(var(--muted-foreground)/0.1)_1px,transparent_1px)] [background-size:16px_16px]">
                <div className="w-full h-full bg-background/90 rounded-lg flex flex-col items-center justify-center text-center p-4">
                     <div className="w-[320px] p-6 border bg-background rounded-lg shadow-lg text-left text-foreground scale-110">
                        <h3 
                            className={cn("font-bold text-lg mb-2 text-foreground cursor-pointer p-1 -m-1 rounded-md", selectedObject.id === 'title' && 'ring-2 ring-primary')} 
                            onClick={() => handleSelectObject('title')}
                        >
                            {sceneObjects.title.text}
                        </h3>
                        <p 
                            className={cn("text-sm mb-4 text-muted-foreground cursor-pointer p-1 -m-1 rounded-md", selectedObject.id === 'description' && 'ring-2 ring-primary')}
                             onClick={() => handleSelectObject('description')}
                        >
                           {sceneObjects.description.text}
                        </p>
                        <Button 
                            id="option-a" 
                            size="sm" 
                            className={cn("w-full mb-2", selectedObject.id === 'option-a' && 'ring-2 ring-primary')}
                            onClick={() => handleSelectObject('option-a')}
                        >
                            {sceneObjects['option-a'].text}
                        </Button>
                        <Button 
                            id="option-b" 
                            size="sm" 
                            variant="outline" 
                            className={cn("w-full", selectedObject.id === 'option-b' && 'ring-2 ring-primary')}
                            onClick={() => handleSelectObject('option-b')}
                        >
                            {sceneObjects['option-b'].text}
                        </Button>
                     </div>
                </div>
           </div>
        </div>

        {/* Properties & Triggers Panel */}
        <div className="col-span-3 bg-background rounded-md p-1 flex flex-col shadow-sm">
          <Tabs defaultValue="properties" className="flex flex-col flex-1 min-h-0">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tools">Tools</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
            </TabsList>
            <ScrollArea className="flex-1">
                <TabsContent value="tools" className="mt-2 p-1">
                    <div className="space-y-4">
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground px-1 mb-2">INTERACTIVE</p>
                            <div className="grid grid-cols-2 gap-2">
                                {tools.map(tool => {
                                    const Icon = tool.icon;
                                    return (
                                        <div key={tool.name} className="flex flex-col items-center justify-center p-2 border rounded-md cursor-grab hover:bg-accent hover:shadow-md active:cursor-grabbing active:bg-primary/10">
                                            <Icon className="h-6 w-6 mb-1 text-primary"/>
                                            <p className="text-xs text-center font-medium">{tool.name}</p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground px-1 mb-2">LOGIC</p>
                            <div className="space-y-2">
                                <Button variant="outline" className="w-full justify-start text-left h-auto py-2">
                                    <Variable className="mr-3 h-5 w-5 text-green-500"/>
                                    <div>
                                        <p className="font-semibold text-sm">Variables</p>
                                        <p className="text-xs text-muted-foreground">Manage scenario variables</p>
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="properties" className="mt-2 p-1">
                    <div className="space-y-4">
                        <div>
                            <Label className="text-xs font-semibold text-muted-foreground">Selected Object</Label>
                            <Input readOnly value={selectedObject.name} className="h-8 text-xs" />
                        </div>
                        <Separator />
                        <div>
                            <h5 className="font-semibold mb-2 flex items-center gap-2"><Settings2 className="h-4 w-4"/> Properties</h5>
                             <div className="space-y-2">
                                <div>
                                    <Label htmlFor="prop-text" className="text-xs">Text</Label>
                                    <Input id="prop-text" value={selectedObject.text} onChange={(e) => setSelectedObject({...selectedObject, text: e.target.value})} className="h-8 text-xs" />
                                </div>
                                 <div>
                                    <Label htmlFor="prop-state" className="text-xs">Initial State</Label>
                                    <Input id="prop-state" readOnly value="Normal" className="h-8 text-xs bg-muted" />
                                </div>
                            </div>
                        </div>
                        <Separator />
                        <div>
                            <h5 className="font-semibold mb-2 flex items-center gap-2"><Zap className="h-4 w-4"/> Triggers</h5>
                            <Card className="bg-muted/50 text-xs">
                                <CardContent className="p-2">
                                    <div className="space-y-2">
                                        <div className="bg-background p-2 rounded-md border">
                                            <p className="font-semibold">Jump to slide</p>
                                            <p className="text-muted-foreground">When user clicks</p>
                                            <div className="text-muted-foreground">Target: <Badge variant="secondary" className="font-mono">1.3 Correct Path</Badge></div>
                                        </div>
                                        <div className="bg-background p-2 rounded-md border">
                                            <p className="font-semibold">Add value to variable</p>
                                            <p className="text-muted-foreground">When user clicks</p>
                                            <div className="text-muted-foreground">Variable: <Badge variant="secondary" className="font-mono">Score</Badge> | Value: <Badge variant="secondary">10</Badge></div>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="w-full mt-2"><PlusCircle className="mr-2 h-3 w-3"/> Add Trigger</Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

    

    