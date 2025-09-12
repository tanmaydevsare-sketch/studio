

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  MousePointer,
  Type,
  RectangleHorizontal,
  ImageIcon,
  Video,
  Layers,
  LayoutTemplate,
  Settings2,
  PlusCircle,
  Trash2,
  Zap,
} from 'lucide-react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { Textarea } from './ui/textarea';

type SceneObjectType = 'Text' | 'Button' | 'Image' | 'Video';

interface SceneObject {
    id: string;
    type: SceneObjectType;
    name: string;
    content: string;
    x: number;
    y: number;
    w: number;
    h: number;
}

const initialSceneObjects: { [key: string]: SceneObject } = {
    'title': { id: 'title', type: 'Text', name: 'Title Text', content: 'Scenario: Customer Complaint', x: 130, y: 80, w: 220, h: 30 },
    'description': { id: 'description', type: 'Text', name: 'Description Text', content: 'A customer is upset that their package is late. What is the first thing you should do?', x: 50, y: 120, w: 380, h: 50 },
    'option-a': { id: 'option-a', type: 'Button', name: "Choice Button A", content: 'Apologize and empathize', x: 120, y: 190, w: 240, h: 40 },
    'option-b': { id: 'option-b', type: 'Button', name: "Choice Button B", content: "Explain why it's late", x: 120, y: 240, w: 240, h: 40 },
};

const objectIcons: { [key: string]: React.ElementType } = {
    'Text': Type,
    'Button': RectangleHorizontal,
    'Image': ImageIcon,
    'Video': Video,
}

const toolIcons: { type: SceneObjectType, icon: React.ElementType }[] = [
    { type: 'Text', icon: Type },
    { type: 'Button', icon: RectangleHorizontal },
    { type: 'Image', icon: ImageIcon },
    { type: 'Video', icon: Video },
]

export function ScenarioEditor() {
  const [sceneObjects, setSceneObjects] = useState<{ [key: string]: SceneObject }>(initialSceneObjects);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>('option-a');
  
  const selectedObject = selectedObjectId ? sceneObjects[selectedObjectId] : null;

  const handleObjectChange = (id: string, property: string, value: string | number) => {
    setSceneObjects(prev => ({
        ...prev,
        [id]: {
            ...prev[id],
            [property]: value
        }
    }));
  };

  const handleAddNewObject = (type: SceneObjectType) => {
    const newId = `${type.toLowerCase()}-${Date.now()}`;
    const newObject: SceneObject = {
        id: newId,
        type: type,
        name: `New ${type}`,
        content: `New ${type}`,
        x: 50,
        y: 50,
        w: type === 'Button' ? 120 : 150,
        h: 40,
    };
    setSceneObjects(prev => ({...prev, [newId]: newObject}));
    setSelectedObjectId(newId);
  }

  const handleDeleteObject = () => {
      if (!selectedObjectId) return;
      
      const newObjects = {...sceneObjects};
      delete newObjects[selectedObjectId];
      setSceneObjects(newObjects);
      setSelectedObjectId(null);
  }
  
  const handleSelectObject = (e: React.MouseEvent, id: string | null) => {
      e.stopPropagation();
      setSelectedObjectId(id);
  }

  const renderObjectOnCanvas = (obj: SceneObject) => {
    const isSelected = selectedObjectId === obj.id;
    const style = {
        position: 'absolute' as const,
        left: `${obj.x}px`,
        top: `${obj.y}px`,
        width: `${obj.w}px`,
        height: `${obj.h}px`,
    };

    const wrapperStyle = {
      ...style,
      outline: isSelected ? '2px solid hsl(var(--primary))' : 'none',
      outlineOffset: '2px',
    };

    switch(obj.type) {
        case 'Text':
            return <div style={wrapperStyle} onClick={(e) => handleSelectObject(e, obj.id)} className="p-1 text-center flex items-center justify-center cursor-pointer">
              <p className={cn(obj.id === 'title' ? 'font-bold text-lg' : 'text-sm text-muted-foreground')}>{obj.content}</p>
            </div>
        case 'Button':
            return <div style={wrapperStyle} onClick={(e) => handleSelectObject(e, obj.id)} className="p-1 cursor-pointer">
                <Button className="w-full h-full" variant={isSelected ? 'default' : 'outline'}>{obj.content}</Button>
            </div>
        default:
            return null;
    }
  }


  return (
    <div className="grid grid-cols-12 gap-4 h-[75vh] w-full text-sm bg-background p-2 rounded-md border">
        {/* Tools Panel */}
        <div className="col-span-1 flex flex-col items-center gap-2 py-2 bg-muted/50 rounded-lg border">
            <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="Select">
                <MousePointer className="h-5 w-5" />
            </Button>
            <Separator />
            {toolIcons.map((tool) => (
                <Button key={tool.type} variant="ghost" size="icon" className="h-9 w-9" aria-label={tool.type} onClick={() => handleAddNewObject(tool.type)}>
                    <tool.icon className="h-5 w-5" />
                </Button>
            ))}
        </div>

        {/* Left Panel */}
        <div className="col-span-2 flex flex-col gap-4">
            <Card className="flex-1 flex flex-col">
                <CardHeader className="p-2 border-b">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2"><LayoutTemplate className="h-4 w-4" /> Slides</CardTitle>
                </CardHeader>
                <CardContent className="p-2 flex-1">
                    <div className="border-2 border-primary rounded-md p-2 cursor-pointer bg-primary/10">
                        <p className="text-xs font-medium truncate">1.1 Welcome Screen</p>
                    </div>
                </CardContent>
            </Card>
            <Card className="flex-1 flex flex-col">
                 <CardHeader className="p-2 border-b">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2"><Layers className="h-4 w-4" /> Layers</CardTitle>
                </CardHeader>
                <CardContent className="p-2 flex-1">
                   <ScrollArea className="h-full">
                       <div className="space-y-1">
                           {Object.values(sceneObjects).map(obj => {
                               const Icon = objectIcons[obj.type] || Type;
                               return (
                                   <div 
                                        key={obj.id} 
                                        onClick={(e) => handleSelectObject(e, obj.id)}
                                        className={cn("flex items-center gap-2 p-1.5 rounded-md cursor-pointer text-xs", selectedObjectId === obj.id ? 'bg-accent font-semibold' : 'hover:bg-accent/50')}
                                    >
                                        <Icon className="h-3 w-3 flex-shrink-0" />
                                        <span className="truncate flex-1">{obj.name}</span>
                                   </div>
                               );
                           })}
                       </div>
                   </ScrollArea>
                </CardContent>
            </Card>
        </div>

        {/* Center Canvas */}
        <div className="col-span-6 bg-muted/30 rounded-lg flex items-center justify-center p-4 border" onClick={(e) => handleSelectObject(e, null)}>
           <div className="bg-background w-full max-w-lg aspect-video rounded-md shadow-inner flex flex-col items-center justify-center text-center p-8 border relative overflow-hidden">
                {Object.values(sceneObjects).map(obj => (
                    <div key={obj.id}>
                        {renderObjectOnCanvas(obj)}
                    </div>
                ))}
           </div>
        </div>

        {/* Right Panel - Inspector */}
        <div className="col-span-3">
             <Card className="h-full">
                <CardHeader className="p-2 border-b">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2"><Settings2 className="h-4 w-4" /> Inspector</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                    <ScrollArea className="h-[calc(75vh-50px)]">
                    {selectedObject ? (
                        <div className="space-y-4 p-1">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label className="text-xs text-muted-foreground">Selected Layer</Label>
                                    <div className="font-semibold">{selectedObject.name}</div>
                                </div>
                                <Button variant="destructive" size="sm" onClick={handleDeleteObject}>
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                </Button>
                            </div>
                            <Separator />
                            
                            <div className="space-y-2">
                                <Label htmlFor="name-input" className="text-xs font-semibold">Layer Name</Label>
                                <Input id="name-input" value={selectedObject.name} onChange={(e) => handleObjectChange(selectedObject.id, 'name', e.target.value)} />
                            </div>

                            { (selectedObject.type === 'Text' || selectedObject.type === 'Button') &&
                                <div className="space-y-2">
                                    <Label htmlFor="content-input" className="text-xs font-semibold">Content</Label>
                                    <Textarea id="content-input" value={selectedObject.content} onChange={(e) => handleObjectChange(selectedObject.id, 'content', e.target.value)} />
                                </div>
                            }
                            
                            <div className="space-y-2">
                                <h4 className="text-xs font-semibold">Transform</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <Label htmlFor="pos-x" className="text-xs">X</Label>
                                        <Input id="pos-x" type="number" value={selectedObject.x} onChange={(e) => handleObjectChange(selectedObject.id, 'x', parseInt(e.target.value))} />
                                    </div>
                                    <div>
                                        <Label htmlFor="pos-y" className="text-xs">Y</Label>
                                        <Input id="pos-y" type="number" value={selectedObject.y} onChange={(e) => handleObjectChange(selectedObject.id, 'y', parseInt(e.target.value))} />
                                    </div>
                                     <div>
                                        <Label htmlFor="size-w" className="text-xs">W</Label>
                                        <Input id="size-w" type="number" value={selectedObject.w} onChange={(e) => handleObjectChange(selectedObject.id, 'w', parseInt(e.target.value))} />
                                    </div>
                                     <div>
                                        <Label htmlFor="size-h" className="text-xs">H</Label>
                                        <Input id="size-h" type="number" value={selectedObject.h} onChange={(e) => handleObjectChange(selectedObject.id, 'h', parseInt(e.target.value))} />
                                    </div>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2 text-xs"><Zap className="h-4 w-4"/> Triggers</h4>
                                <Card className="bg-muted/50 text-xs">
                                    <CardContent className="p-2">
                                        <Button variant="outline" size="sm" className="w-full mt-2"><PlusCircle className="mr-2 h-3 w-3"/> Add Trigger</Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground py-10 px-4">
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
