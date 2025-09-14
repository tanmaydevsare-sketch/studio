
'use client';

import { useEffect, useState, useCallback, useRef, createContext, useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from '../ui/textarea';
import { PlusCircle, Trash2, Square, Type, Image as ImageIcon, User as UserIcon, MousePointer, CaseSensitive, AlignHorizontalJustifyStart, AlignHorizontalJustifyEnd, AlignHorizontalJustifyCenter, AlignVerticalJustifyStart, AlignVerticalJustifyCenter, AlignVerticalJustifyEnd, SendToBack, BringToFront, Undo, Redo, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { cn } from '@/lib/utils';
import { createScenarioStore, useScenarioStore, type ScenarioState, type ScenarioActions } from '@/stores/scenario-store';
import type { Scene, ScenarioObject, ScenarioContent } from '@/lib/types';
import { DndContext, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useStore, type StoreApi } from 'zustand';


// --- Sortable Layer Item ---
const SortableLayerItem = ({ id, children }: { id: string, children: React.ReactNode }) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
    const style = { transform: CSS.Transform.toString(transform), transition };
    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            {children}
        </div>
    );
};


const InspectorPanel = () => {
    const store = useScenarioStore();
    if (!store) throw new Error("Missing ScenarioContext.Provider");
    const { scenes, activeSceneId, selectedObjectIds, updateObject, deleteObject, addObject } = useStore(store, state => ({
        scenes: state.scenes,
        activeSceneId: state.activeSceneId,
        selectedObjectIds: state.selectedObjectIds,
        updateObject: state.updateObject,
        deleteObject: state.deleteObject,
        addObject: state.addObject,
    }));
    
    const activeScene = scenes[activeSceneId];
    const selectedObject = activeScene && selectedObjectIds.length === 1 ? activeScene.objects[selectedObjectIds[0]] : null;

    if (!activeScene) {
        return <div className="text-center text-sm text-muted-foreground pt-10">No active scene.</div>
    }

    if (selectedObjectIds.length > 1) {
         return (
            <div className="text-center text-sm text-muted-foreground pt-10">
                <p className="font-semibold">{selectedObjectIds.length} objects selected</p>
                 <p className="text-xs mt-1 mb-4">Select a single object to edit its properties.</p>
            </div>
        )
    }

    if (!selectedObject) {
        return (
            <div className="space-y-2 pt-10">
                <p className="text-center text-sm font-semibold mb-2">Add to Scene</p>
                <Button variant="outline" className="w-full justify-start" onClick={() => addObject('text')}><Type className="mr-2 h-4 w-4"/> Add Text</Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addObject('button')}><Square className="mr-2 h-4 w-4"/> Add Button</Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addObject('image')}><ImageIcon className="mr-2 h-4 w-4"/> Add Image</Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addObject('character')}><UserIcon className="mr-2 h-4 w-4"/> Add Character</Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addObject('hotspot')}><MousePointer className="mr-2 h-4 w-4"/> Add Hotspot</Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addObject('input')}><CaseSensitive className="mr-2 h-4 w-4"/> Add Text Input</Button>
            </div>
        )
    }

    return (
        <div className="space-y-4">
             <div>
                <Label className="text-xs">Object ID</Label>
                <div className="text-xs text-muted-foreground font-mono">{selectedObject.id}</div>
            </div>
            
            <div><Label htmlFor="obj-width">Name</Label><Input id="obj-width" value={selectedObject.id} readOnly disabled/></div>

            {selectedObject.type === 'text' && (
                <div><Label htmlFor="text-content">Text Content</Label><Textarea id="text-content" value={selectedObject.content} onChange={(e) => updateObject(selectedObject.id, { content: e.target.value })}/></div>
            )}
             {selectedObject.type === 'button' && (
                <div><Label htmlFor="button-label">Button Label</Label><Input id="button-label" value={selectedObject.content} onChange={(e) => updateObject(selectedObject.id, { content: e.target.value })}/></div>
            )}
            {selectedObject.type === 'image' && (
                <div><Label htmlFor="image-url">Image URL</Label><Input id="image-url" value={selectedObject.content} onChange={(e) => updateObject(selectedObject.id, { content: e.target.value })}/></div>
            )}
            {selectedObject.type === 'character' && (
                <div><Label htmlFor="char-name">Character Name</Label><Input id="char-name" value={selectedObject.content} onChange={(e) => updateObject(selectedObject.id, { content: e.target.value })}/></div>
            )}
            {selectedObject.type === 'input' && (
                <div><Label htmlFor="input-placeholder">Placeholder</Label><Input id="input-placeholder" value={selectedObject.content} onChange={(e) => updateObject(selectedObject.id, { content: e.target.value })}/></div>
            )}
            
            <div className="grid grid-cols-2 gap-2">
                <div><Label htmlFor="pos-x">X</Label><Input id="pos-x" type="number" value={selectedObject.x} onChange={e => updateObject(selectedObject.id, { x: parseInt(e.target.value)})} /></div>
                <div><Label htmlFor="pos-y">Y</Label><Input id="pos-y" type="number" value={selectedObject.y} onChange={e => updateObject(selectedObject.id, { y: parseInt(e.target.value)})} /></div>
            </div>
             <div className="grid grid-cols-2 gap-2">
                <div><Label htmlFor="width">Width</Label><Input id="width" type="number" value={selectedObject.width} onChange={e => updateObject(selectedObject.id, { width: parseInt(e.target.value)})} /></div>
                <div><Label htmlFor="height">Height</Label><Input id="height" type="number" value={selectedObject.height} onChange={e => updateObject(selectedObject.id, { height: parseInt(e.target.value)})} /></div>
            </div>
            
            { (selectedObject.type === 'button' || selectedObject.type === 'hotspot') && (
                <div className="space-y-2 border-t pt-4">
                    <Label className="flex items-center gap-2">Action</Label>
                    <Select value={selectedObject.action?.targetSceneId || 'none'} onValueChange={(targetSceneId) => updateObject(selectedObject.id, { action: targetSceneId && targetSceneId !== 'none' ? { type: 'goToScene', targetSceneId } : undefined })}>
                        <SelectTrigger><SelectValue placeholder="No Action" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="none">No Action</SelectItem>
                            {Object.values(scenes).filter(s => s.id !== activeSceneId).map(scene => (
                                <SelectItem key={scene.id} value={scene.id}>{scene.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}

            <Button variant="destructive" onClick={() => deleteObject(selectedObject.id)} className="w-full mt-4">
                <Trash2 className="mr-2 h-4 w-4"/> Delete Object
            </Button>
        </div>
    )
}

const AuthoringToolbar = () => {
    const store = useScenarioStore();
    if (!store) throw new Error("Missing ScenarioContext.Provider");
    const { alignObjects, moveLayers, undo, redo, past, future } = useStore(store, state => ({
        alignObjects: state.alignObjects,
        moveLayers: state.moveLayers,
        undo: state.undo,
        redo: state.redo,
        past: state.past,
        future: state.future,
    }));

    return (
         <div className="flex items-center justify-between p-1 border-b">
            <div className="flex items-center gap-1">
                 <Button variant="ghost" size="icon" title="Undo (Ctrl+Z)" onClick={undo} disabled={past.length === 0}><Undo className="h-4 w-4"/></Button>
                 <Button variant="ghost" size="icon" title="Redo (Ctrl+Y)" onClick={redo} disabled={future.length === 0}><Redo className="h-4 w-4"/></Button>
            </div>
             <div className="flex items-center gap-1">
                 <Button variant="ghost" size="icon" title="Align Left" onClick={() => alignObjects('left')}><AlignHorizontalJustifyStart className="h-4 w-4"/></Button>
                 <Button variant="ghost" size="icon" title="Align Center" onClick={() => alignObjects('center-horizontal')}><AlignHorizontalJustifyCenter className="h-4 w-4"/></Button>
                 <Button variant="ghost" size="icon" title="Align Right" onClick={() => alignObjects('right')}><AlignHorizontalJustifyEnd className="h-4 w-4"/></Button>
            </div>
             <div className="flex items-center gap-1">
                 <Button variant="ghost" size="icon" title="Align Top" onClick={() => alignObjects('top')}><AlignVerticalJustifyStart className="h-4 w-4"/></Button>
                 <Button variant="ghost" size="icon" title="Align Middle" onClick={() => alignObjects('center-vertical')}><AlignVerticalJustifyCenter className="h-4 w-4"/></Button>
                 <Button variant="ghost" size="icon" title="Align Bottom" onClick={() => alignObjects('bottom')}><AlignVerticalJustifyEnd className="h-4 w-4"/></Button>
            </div>
             <div className="flex items-center gap-1">
                 <Button variant="ghost" size="icon" title="Bring to Front" onClick={() => moveLayers('front')}><BringToFront className="h-4 w-4"/></Button>
                 <Button variant="ghost" size="icon" title="Send to Back" onClick={() => moveLayers('back')}><SendToBack className="h-4 w-4"/></Button>
            </div>
        </div>
    )
}

// The main UI for the editor, rendered only when the store is initialized.
const ScenarioEditor = () => {
    const store = useScenarioStore();
    if (!store) throw new Error("Missing ScenarioContext.Provider");
    
    const { scenes, activeSceneId, setActiveSceneId, addScene, deleteScene, selectedObjectIds, selectObject, deselectAllObjects, updateObjectOrder, undo, redo } = useStore(store, s => s);
    
    const activeScene = scenes[activeSceneId];
    
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        })
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'z') {
                    e.preventDefault();
                    undo();
                } else if (e.key === 'y') {
                    e.preventDefault();
                    redo();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [undo, redo]);


    const handleLayerDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id && activeScene) {
            const oldIndex = activeScene.objectOrder.indexOf(active.id as string);
            const newIndex = activeScene.objectOrder.indexOf(over!.id as string);
            updateObjectOrder(arrayMove(activeScene.objectOrder, oldIndex, newIndex));
        }
    };
    
    const renderObject = (object: ScenarioObject) => {
        switch(object.type) {
            case 'text':
                return <div className="text-sm w-full h-full overflow-hidden p-1">{object.content}</div>;
            case 'button':
                return <Button className="w-full h-full" variant="outline">{object.content}</Button>;
            case 'image':
                return <img src={object.content || `https://picsum.photos/seed/${object.id}/200/100`} alt="placeholder" className="w-full h-full object-cover" />;
            case 'character':
                 return <div className="w-full h-full flex flex-col items-center justify-center bg-muted/50 rounded border-dashed"><UserIcon className="h-1/2 w-1/2 text-muted-foreground"/><p className="text-xs text-muted-foreground mt-2">{object.content}</p></div>;
            case 'hotspot':
                return <div className="w-full h-full bg-blue-500/20 border-2 border-dashed border-blue-500 rounded"></div>
            case 'input':
                return <Input placeholder={object.content} className="w-full h-full"/>
            default:
                return null;
        }
    }
    
    return (
        <Card className="h-full border-0 shadow-none">
            <CardHeader>
                <CardTitle>Interactive Scenario Builder</CardTitle>
                <CardDescription>Create branching scenarios with multiple scenes, text, and buttons.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="grid grid-cols-12 gap-4 h-[65vh] border rounded-lg bg-muted/20">
                    {/* Left Panel */}
                    <div className="col-span-3 space-y-4 flex flex-col p-2">
                        <Card className="flex-1 flex flex-col min-h-0">
                            <CardHeader className="p-2 border-b flex-shrink-0">
                                <CardTitle className="text-base flex items-center justify-between">Scenes<Button size="icon" variant="ghost" className="h-7 w-7" onClick={addScene}><PlusCircle className="h-4 w-4"/></Button></CardTitle>
                            </CardHeader>
                            <CardContent className="p-2 flex-1 overflow-y-auto">
                                {Object.values(scenes).map(scene => (
                                    <div key={scene.id} className={cn("flex items-center justify-between p-2 rounded-md cursor-pointer", activeSceneId === scene.id ? 'bg-primary/10' : 'hover:bg-accent/50')} onClick={() => setActiveSceneId(scene.id)}>
                                        <span className="text-sm font-medium truncate">{scene.name}</span>
                                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); deleteScene(scene.id)}} disabled={Object.keys(scenes).length <= 1}><Trash2 className="h-3 w-3"/></Button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                        <Card className="flex-1 flex flex-col min-h-0">
                            <CardHeader className="p-2 border-b flex-shrink-0"><CardTitle className="text-base">Layers</CardTitle></CardHeader>
                            <CardContent className="p-2 flex-1 overflow-y-auto">
                                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleLayerDragEnd}>
                                    <SortableContext items={activeScene?.objectOrder || []} strategy={verticalListSortingStrategy}>
                                         {activeScene && [...activeScene.objectOrder].reverse().map(objId => {
                                            const obj = activeScene.objects[objId];
                                            if (!obj) return null;
                                            return (
                                                <SortableLayerItem key={obj.id} id={obj.id}>
                                                    <div className={cn("flex items-center gap-2 p-2 rounded-md cursor-pointer", selectedObjectIds.includes(obj.id) ? 'bg-primary/10' : 'hover:bg-accent/50')} onClick={() => selectObject(obj.id)}>
                                                        {obj.type === 'text' && <Type className="h-4 w-4"/>}
                                                        {obj.type === 'button' && <Square className="h-4 w-4"/>}
                                                        {obj.type === 'image' && <ImageIcon className="h-4 w-4"/>}
                                                        {obj.type === 'character' && <UserIcon className="h-4 w-4"/>}
                                                        {obj.type === 'hotspot' && <MousePointer className="h-4 w-4"/>}
                                                        {obj.type === 'input' && <CaseSensitive className="h-4 w-4"/>}
                                                        <span className="text-sm truncate">{obj.id}</span>
                                                    </div>
                                                </SortableLayerItem>
                                            )
                                         })}
                                    </SortableContext>
                                </DndContext>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Center Panel: Canvas */}
                    <div className="col-span-6 flex flex-col">
                         <AuthoringToolbar />
                         <div className="flex-grow relative bg-background border-l border-r border-b rounded-b-md" onClick={(e) => { if(e.currentTarget === e.target) deselectAllObjects(); }}>
                            {activeScene && activeScene.objectOrder.map((objId, index) => {
                                const obj = activeScene.objects[objId];
                                if(!obj) return null;
                                return (
                                    <div key={obj.id} className={cn("absolute cursor-pointer border border-transparent hover:border-dashed hover:border-primary/50 p-0.5", selectedObjectIds.includes(obj.id) && "border-primary border-dashed")}
                                        style={{ left: obj.x, top: obj.y, width: obj.width, height: obj.height, zIndex: index }}
                                        onClick={(e) => { e.stopPropagation(); selectObject(obj.id, e.ctrlKey || e.metaKey); }}
                                    >
                                        <div className="w-full h-full relative pointer-events-none">
                                          {renderObject(obj)}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Right Panel: Inspector */}
                    <div className="col-span-3 p-2">
                         <Card className="h-full">
                            <CardHeader className="p-2 border-b"><CardTitle className="text-base">Inspector</CardTitle></CardHeader>
                            <CardContent className="p-4"><InspectorPanel /></CardContent>
                        </Card>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

interface ScenarioLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function ScenarioLessonEditor({ content, onContentChange }: ScenarioLessonEditorProps) {
    const storeRef = useRef<ReturnType<typeof createScenarioStore>>();

    if (!storeRef.current) {
        storeRef.current = createScenarioStore(content);
    }
    
    useEffect(() => {
        if (!storeRef.current) return;
        
        const unsubscribe = storeRef.current.subscribe(state => {
             onContentChange({
                scenes: state.scenes,
                startSceneId: state.startSceneId,
                variables: state.variables,
            });
        });

        // Also, if the initial content prop changes, we might need to reload the store.
        // This handles cases where the user navigates between different scenarios without unmounting the editor.
        storeRef.current.getState().load(content);

        return () => unsubscribe();
    }, [content, onContentChange]);


    return (
        <ScenarioContext.Provider value={storeRef.current}>
            <ScenarioEditor />
        </ScenarioContext.Provider>
    );
}

const ScenarioContext = createContext<ReturnType<typeof createScenarioStore> | undefined>(undefined);
export const useScenarioStore = () => {
    const store = useContext(ScenarioContext);
    if (!store) {
        throw new Error('useScenarioStore must be used within a ScenarioContext.Provider');
    }
    return store;
}
    

    