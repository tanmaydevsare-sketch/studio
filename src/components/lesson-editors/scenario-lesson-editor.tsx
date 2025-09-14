
'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from '../ui/textarea';
import { PlusCircle, Trash2, Square, Type } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { cn } from '@/lib/utils';
import { produce } from 'immer';

// Data Structures
interface SceneObject {
    id: string;
    type: 'text' | 'button' | 'image';
    content: string;
    x: number;
    y: number;
    width: number;
    height: number;
    action?: {
        type: 'goToScene';
        targetSceneId: string;
    }
}

interface Scene {
    id:string;
    name: string;
    objects: Record<string, SceneObject>;
}

interface ScenarioContent {
    scenes: Record<string, Scene>;
    startSceneId: string;
}

interface ScenarioLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

const InspectorPanel = ({ selectedObject, scenes, onObjectChange, onDeleteObject, onObjectActionChange, onAddObject }: {
    selectedObject: SceneObject | null,
    scenes: Record<string, Scene>,
    onObjectChange: (id: string, newProps: Partial<SceneObject>) => void,
    onDeleteObject: (id: string) => void,
    onObjectActionChange: (objectId: string, action: SceneObject['action']) => void,
    onAddObject: (type: 'text' | 'button') => void,
}) => {
    if (!selectedObject) {
        return (
            <div className="text-center text-sm text-muted-foreground pt-10">
                <p className="font-semibold">Add to Scene</p>
                <p className="text-xs mt-1 mb-4">Add new objects to the currently selected scene.</p>
                <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start" onClick={() => onAddObject('text')}>
                        <Type className="mr-2 h-4 w-4"/> Add Text
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={() => onAddObject('button')}>
                        <Square className="mr-2 h-4 w-4"/> Add Button
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-4">
             <div>
                <Label className="text-xs">Object ID</Label>
                <div className="text-xs text-muted-foreground font-mono">{selectedObject.id}</div>
            </div>

            {selectedObject.type === 'text' && (
                <div>
                    <Label htmlFor="text-content">Text Content</Label>
                    <Textarea 
                        id="text-content"
                        value={selectedObject.content}
                        onChange={(e) => onObjectChange(selectedObject.id, { content: e.target.value })}
                    />
                </div>
            )}
             {selectedObject.type === 'button' && (
                <div>
                    <Label htmlFor="button-label">Button Label</Label>
                    <Input 
                        id="button-label"
                        value={selectedObject.content}
                        onChange={(e) => onObjectChange(selectedObject.id, { content: e.target.value })}
                    />
                </div>
            )}
            
            <div className="grid grid-cols-2 gap-2">
                <div><Label htmlFor="pos-x">X</Label><Input id="pos-x" type="number" value={selectedObject.x} onChange={e => onObjectChange(selectedObject.id, { x: parseInt(e.target.value)})} /></div>
                <div><Label htmlFor="pos-y">Y</Label><Input id="pos-y" type="number" value={selectedObject.y} onChange={e => onObjectChange(selectedObject.id, { y: parseInt(e.target.value)})} /></div>
            </div>
            
            {selectedObject.type === 'button' && (
                <div className="space-y-2 border-t pt-4">
                    <Label className="flex items-center gap-2"> Action</Label>
                    <Select
                        value={selectedObject.action?.targetSceneId || ''}
                        onValueChange={(targetSceneId) => onObjectActionChange(selectedObject.id, targetSceneId && targetSceneId !== 'none' ? { type: 'goToScene', targetSceneId } : undefined)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="No Action" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="none">No Action</SelectItem>
                            {Object.values(scenes).map(scene => (
                                <SelectItem key={scene.id} value={scene.id}>{scene.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}

            <Button variant="destructive" onClick={() => onDeleteObject(selectedObject.id)} className="w-full mt-4">
                <Trash2 className="mr-2 h-4 w-4"/> Delete Object
            </Button>
        </div>
    )
}

export function ScenarioLessonEditor({ content, onContentChange }: ScenarioLessonEditorProps) {
    
    const [scenario, setScenario] = useState<ScenarioContent>(
        content && content.scenes ? content : { scenes: { 'scene-1': { id: 'scene-1', name: 'Start Scene', objects: {} } }, startSceneId: 'scene-1' }
    );
    const [activeSceneId, setActiveSceneId] = useState<string>(scenario.startSceneId);
    const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);

    const activeScene = scenario.scenes[activeSceneId];
    const selectedObject = selectedObjectId ? activeScene?.objects[selectedObjectId] : null;

    const handleUpdate = (newScenario: ScenarioContent) => {
        setScenario(newScenario);
        onContentChange(newScenario);
    }
    
    const handleAddScene = () => {
        const newId = `scene-${Date.now()}`;
        const newScene: Scene = { id: newId, name: `New Scene ${Object.keys(scenario.scenes).length + 1}`, objects: {} };

        const newScenario = produce(scenario, draft => {
            draft.scenes[newId] = newScene;
        });
        handleUpdate(newScenario);
        setActiveSceneId(newId);
    };
    
    const handleDeleteScene = (sceneId: string) => {
        if(Object.keys(scenario.scenes).length <= 1) return alert("You must have at least one scene.");

        const newScenario = produce(scenario, draft => {
            if (draft.scenes[sceneId]) {
                delete draft.scenes[sceneId];
                if (draft.startSceneId === sceneId) {
                    draft.startSceneId = Object.keys(draft.scenes)[0];
                }
                // Also need to remove actions pointing to the deleted scene
                for (const scene of Object.values(draft.scenes)) {
                    for (const object of Object.values(scene.objects)) {
                        if (object.action?.targetSceneId === sceneId) {
                            object.action = undefined;
                        }
                    }
                }
            }
        });

        handleUpdate(newScenario);
        // If the active scene was deleted, switch to the new start scene
        if (activeSceneId === sceneId) {
            setActiveSceneId(newScenario.startSceneId);
        }
    };
    
    const handleAddObject = (type: 'text' | 'button') => {
        const newId = `obj-${Date.now()}`;
        const newObject: SceneObject = {
            id: newId, type, content: `New ${type}`,
            x: 50, y: 50, width: type === 'text' ? 200 : 150, height: 50
        };

        const newScenario = produce(scenario, draft => {
            if (draft.scenes[activeSceneId]) {
              draft.scenes[activeSceneId].objects[newId] = newObject;
            }
        });
        handleUpdate(newScenario);
        setSelectedObjectId(newId);
    };
    
    const handleObjectChange = (id: string, newProps: Partial<SceneObject>) => {
        const newScenario = produce(scenario, draft => {
             if (draft.scenes[activeSceneId]?.objects[id]) {
                Object.assign(draft.scenes[activeSceneId].objects[id], newProps);
            }
        });
        handleUpdate(newScenario);
    };

    const handleDeleteObject = (id: string) => {
        const newScenario = produce(scenario, draft => {
            if (draft.scenes[activeSceneId]?.objects[id]) {
                delete draft.scenes[activeSceneId].objects[id];
            }
        });
        handleUpdate(newScenario);
        setSelectedObjectId(null);
    };

    const handleObjectActionChange = (objectId: string, action: SceneObject['action']) => {
        const newScenario = produce(scenario, draft => {
             if (draft.scenes[activeSceneId]?.objects[objectId]) {
                draft.scenes[activeSceneId].objects[objectId].action = action;
            }
        });
        handleUpdate(newScenario);
    }

    return (
        <Card className="h-full border-0 shadow-none">
            <CardHeader>
                <CardTitle>Interactive Scenario Builder</CardTitle>
                <CardDescription>Create branching scenarios with multiple scenes, text, and buttons.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-12 gap-4 h-[65vh] border rounded-lg p-2 bg-muted/20">
                    {/* Left Panel: Scenes & Layers */}
                    <div className="col-span-3 space-y-4 flex flex-col">
                        <Card className="flex-1 flex flex-col min-h-0">
                            <CardHeader className="p-2 border-b flex-shrink-0">
                                <CardTitle className="text-base flex items-center justify-between">
                                    Scenes
                                    <Button size="icon" variant="ghost" className="h-7 w-7" onClick={handleAddScene}><PlusCircle className="h-4 w-4"/></Button>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-2 flex-1 overflow-y-auto">
                                {Object.values(scenario.scenes).map(scene => (
                                    <div 
                                        key={scene.id} 
                                        className={cn("flex items-center justify-between p-2 rounded-md cursor-pointer", activeSceneId === scene.id ? 'bg-primary/10' : 'hover:bg-accent/50')}
                                        onClick={() => {
                                            setSelectedObjectId(null);
                                            setActiveSceneId(scene.id);
                                        }}
                                    >
                                        <span className="text-sm font-medium truncate">{scene.name}</span>
                                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); handleDeleteScene(scene.id)}}><Trash2 className="h-3 w-3"/></Button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                        <Card className="flex-1 flex flex-col min-h-0">
                            <CardHeader className="p-2 border-b flex-shrink-0"><CardTitle className="text-base">Layers</CardTitle></CardHeader>
                             <CardContent className="p-2 flex-1 overflow-y-auto">
                                 {activeScene && Object.values(activeScene.objects).map(obj => (
                                      <div key={obj.id} className={cn("flex items-center gap-2 p-2 rounded-md cursor-pointer", selectedObjectId === obj.id ? 'bg-primary/10' : 'hover:bg-accent/50')} onClick={() => setSelectedObjectId(obj.id)}>
                                          {obj.type === 'text' && <Type className="h-4 w-4"/>}
                                          {obj.type === 'button' && <Square className="h-4 w-4"/>}
                                          <span className="text-sm truncate">{obj.content}</span>
                                      </div>
                                 ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Center Panel: Canvas */}
                    <div className="col-span-6 relative bg-background border rounded-md" onClick={() => setSelectedObjectId(null)}>
                        {activeScene && Object.values(activeScene.objects).map(obj => (
                            <div 
                                key={obj.id}
                                className={cn("absolute cursor-move p-2", selectedObjectId === obj.id && "outline-dashed outline-1 outline-primary ring-2 ring-primary/20")}
                                style={{ left: obj.x, top: obj.y, width: obj.width, height: obj.height }}
                                onClick={(e) => { e.stopPropagation(); setSelectedObjectId(obj.id); }}
                            >
                                {obj.type === 'text' && <div className="text-sm w-full h-full overflow-hidden">{obj.content}</div>}
                                {obj.type === 'button' && <Button className="w-full h-full" variant="outline">{obj.content}</Button>}
                            </div>
                        ))}
                    </div>

                    {/* Right Panel: Inspector */}
                    <div className="col-span-3">
                         <Card className="h-full">
                            <CardHeader className="p-2 border-b"><CardTitle className="text-base">Inspector</CardTitle></CardHeader>
                            <CardContent className="p-2">
                                <InspectorPanel 
                                    selectedObject={selectedObject}
                                    scenes={scenario.scenes}
                                    onObjectChange={handleObjectChange}
                                    onDeleteObject={handleDeleteObject}
                                    onObjectActionChange={handleObjectActionChange}
                                    onAddObject={handleAddObject}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
