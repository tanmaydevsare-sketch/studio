

'use client';

import { create, useStore } from 'zustand';
import { produce } from 'immer';
import type { ScenarioContent, Scene, ScenarioObject } from '@/lib/types';
import { createContext, useContext } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import { createStore } from 'zustand/vanilla';

export type ScenarioState = {
    scenes: Record<string, Scene>;
    startSceneId: string;
    variables: Record<string, 'string' | 'number' | 'boolean'>;
    activeSceneId: string;
    selectedObjectIds: string[];
};

export type ScenarioActions = {
    initialize: (content?: Partial<ScenarioContent>) => void;
    addScene: () => void;
    setActiveSceneId: (sceneId: string) => void;
    deleteScene: (sceneId: string) => void;
    addObject: (type: ScenarioObject['type']) => void;
    selectObject: (objectId: string, multi?: boolean) => void;
    deselectAllObjects: () => void;
    updateObject: (objectId: string, props: Partial<ScenarioObject>) => void;
    deleteObject: (objectId: string) => void;
    updateObjectOrder: (newOrder: string[]) => void;
    alignObjects: (direction: 'left' | 'right' | 'top' | 'bottom' | 'center-horizontal' | 'center-vertical') => void;
    moveLayers: (direction: 'forward' | 'backward' | 'front' | 'back') => void;
    undo: () => void;
    redo: () => void;
};


const defaultInitialState: ScenarioState = {
    scenes: {},
    startSceneId: '',
    variables: {},
    activeSceneId: '',
    selectedObjectIds: [],
};

type ScenarioStore = ScenarioState & ScenarioActions;

export const createScenarioStore = () => {
    return createStore<ScenarioStore>()(
            (set, get) => ({
                ...defaultInitialState,
                // Basic undo/redo implementation
                past: [] as ScenarioState[],
                future: [] as ScenarioState[],
                
                // --- Core Actions ---
                initialize: (content?: Partial<ScenarioContent>) => {
                    const initialScenes = content?.scenes && Object.keys(content.scenes).length > 0
                        ? content.scenes
                        : { 'scene-1': { id: 'scene-1', name: 'Start Scene', objects: {}, objectOrder: [] } };

                    const initialStartSceneId = content?.startSceneId && initialScenes[content.startSceneId]
                        ? content.startSceneId
                        : Object.keys(initialScenes)[0];

                    set({
                        scenes: initialScenes,
                        startSceneId: initialStartSceneId,
                        variables: content?.variables || {},
                        activeSceneId: initialStartSceneId,
                        selectedObjectIds: [],
                        past: [],
                        future: [],
                    });
                },

                setActiveSceneId: (sceneId: string) => {
                    const present = get();
                    set({
                        ...present,
                        past: [...present.past, { scenes: present.scenes, startSceneId: present.startSceneId, variables: present.variables, activeSceneId: present.activeSceneId, selectedObjectIds: present.selectedObjectIds } ],
                        activeSceneId: sceneId,
                        selectedObjectIds: [],
                        future: []
                    })
                },
                addScene: () => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const newId = `scene-${Date.now()}`;
                    state.scenes[newId] = { id: newId, name: `New Scene ${Object.keys(state.scenes).length + 1}`, objects: {}, objectOrder: [] };
                    state.activeSceneId = newId;
                    state.selectedObjectIds = [];
                })),
                deleteScene: (sceneId: string) => set(produce((state: ScenarioStore) => {
                    if (Object.keys(state.scenes).length <= 1) return;
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    delete state.scenes[sceneId];
                    if (state.startSceneId === sceneId) {
                        state.startSceneId = Object.keys(state.scenes)[0];
                    }
                    if (state.activeSceneId === sceneId) {
                        state.activeSceneId = state.startSceneId;
                        state.selectedObjectIds = [];
                    }
                })),
                addObject: (type: ScenarioObject['type']) => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const newId = `obj-${Date.now()}`;
                    const newObject: ScenarioObject = {
                        id: newId, type, content: `New ${type}`,
                        x: 50, y: 50, width: type === 'button' ? 150 : 200, height: 50
                    };
                    const activeScene = state.scenes[state.activeSceneId];
                    if (activeScene) {
                        activeScene.objects[newId] = newObject;
                        activeScene.objectOrder.push(newId);
                        state.selectedObjectIds = [newId];
                    }
                })),
                selectObject: (objectId: string, multi = false) => set(produce((state: ScenarioStore) => {
                    const { selectedObjectIds } = state;
                    if (multi) {
                        if (selectedObjectIds.includes(objectId)) {
                            state.selectedObjectIds = selectedObjectIds.filter(id => id !== objectId);
                        } else {
                            state.selectedObjectIds.push(objectId);
                        }
                    } else {
                        state.selectedObjectIds = [objectId];
                    }
                })),
                deselectAllObjects: () => set(produce((state: ScenarioStore) => {
                    state.selectedObjectIds = [];
                })),
                updateObject: (objectId: string, props: Partial<ScenarioObject>) => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const activeScene = state.scenes[state.activeSceneId];
                    if (activeScene?.objects[objectId]) {
                        Object.assign(activeScene.objects[objectId], props);
                    }
                })),
                deleteObject: (objectId: string) => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const activeScene = state.scenes[state.activeSceneId];
                    if (activeScene) {
                        delete activeScene.objects[objectId];
                        activeScene.objectOrder = activeScene.objectOrder.filter(id => id !== objectId);
                        state.selectedObjectIds = state.selectedObjectIds.filter(id => id !== objectId);
                    }
                })),
                updateObjectOrder: (newOrder: string[]) => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const activeScene = state.scenes[state.activeSceneId];
                    if (activeScene) {
                        activeScene.objectOrder = newOrder;
                    }
                })),
                alignObjects: (direction) => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const { scenes, activeSceneId, selectedObjectIds } = state;
                    const scene = scenes[activeSceneId];
                    if (!scene || selectedObjectIds.length < 2) return;
    
                    const selectedObjects = selectedObjectIds.map(id => scene.objects[id]);
    
                    switch (direction) {
                        case 'left': {
                            const minX = Math.min(...selectedObjects.map(o => o.x));
                            selectedObjects.forEach(o => { scene.objects[o.id].x = minX });
                            break;
                        }
                        case 'right': {
                            const maxX = Math.max(...selectedObjects.map(o => o.x + o.width));
                            selectedObjects.forEach(o => { scene.objects[o.id].x = maxX - o.width });
                            break;
                        }
                        case 'top': {
                            const minY = Math.min(...selectedObjects.map(o => o.y));
                            selectedObjects.forEach(o => { scene.objects[o.id].y = minY });
                            break;
                        }
                        case 'bottom': {
                            const maxY = Math.max(...selectedObjects.map(o => o.y + o.height));
                            selectedObjects.forEach(o => { scene.objects[o.id].y = maxY - o.height });
                            break;
                        }
                        case 'center-horizontal': {
                            const totalWidth = Math.max(...selectedObjects.map(o => o.x + o.width)) - Math.min(...selectedObjects.map(o => o.x));
                            const center = Math.min(...selectedObjects.map(o => o.x)) + totalWidth / 2;
                            selectedObjects.forEach(o => { scene.objects[o.id].x = Math.round(center - o.width / 2) });
                            break;
                        }
                        case 'center-vertical': {
                            const totalHeight = Math.max(...selectedObjects.map(o => o.y + o.height)) - Math.min(...selectedObjects.map(o => o.y));
                            const middle = Math.min(...selectedObjects.map(o => o.y)) + totalHeight / 2;
                            selectedObjects.forEach(o => { scene.objects[o.id].y = Math.round(middle - o.height / 2) });
                            break;
                        }
                    }
                })),
                moveLayers: (direction) => set(produce((state: ScenarioStore) => {
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.future = [];
                    const scene = state.scenes[state.activeSceneId];
                    if (!scene || state.selectedObjectIds.length === 0) return;
    
                    const order = [...scene.objectOrder];
                    
                    const move = (arr: string[], from: number, to: number) => {
                        const item = arr.splice(from, 1)[0];
                        arr.splice(to, 0, item);
                    };
    
                    const sortedSelected = [...state.selectedObjectIds].sort((a,b) => order.indexOf(a) - order.indexOf(b));
    
                    if (direction === 'forward' || direction === 'front') {
                        for (let i = sortedSelected.length - 1; i >= 0; i--) {
                            const id = sortedSelected[i];
                            const currentIndex = order.indexOf(id);
                            if (currentIndex === -1) continue;
    
                            if (direction === 'front') {
                                move(order, currentIndex, order.length - 1);
                            } else if (currentIndex < order.length - 1) { // forward
                                move(order, currentIndex, currentIndex + 1);
                            }
                        }
                    } else { // backward or back
                        for (const id of sortedSelected) {
                            const currentIndex = order.indexOf(id);
                            if (currentIndex === -1) continue;
    
                            if (direction === 'back') {
                                move(order, currentIndex, 0);
                            } else if (currentIndex > 0) { // backward
                                move(order, currentIndex, currentIndex - 1);
                            }
                        }
                    }
                    scene.objectOrder = order;
                })),
                undo: () => set(produce((state: ScenarioStore) => {
                    if (state.past.length === 0) return;
                    const lastState = state.past[state.past.length - 1];
                    state.future.unshift({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.scenes = lastState.scenes;
                    state.startSceneId = lastState.startSceneId;
                    state.variables = lastState.variables;
                    state.activeSceneId = lastState.activeSceneId;
                    state.selectedObjectIds = lastState.selectedObjectIds;
                    state.past.pop();
                })),
                redo: () => set(produce((state: ScenarioStore) => {
                    if (state.future.length === 0) return;
                    const nextState = state.future[0];
                    state.past.push({ scenes: state.scenes, startSceneId: state.startSceneId, variables: state.variables, activeSceneId: state.activeSceneId, selectedObjectIds: state.selectedObjectIds });
                    state.scenes = nextState.scenes;
                    state.startSceneId = nextState.startSceneId;
                    state.variables = nextState.variables;
                    state.activeSceneId = nextState.activeSceneId;
                    state.selectedObjectIds = nextState.selectedObjectIds;
                    state.future.shift();
                }))
            })
        
    )
};

type ScenarioStoreApi = ReturnType<typeof createScenarioStore>;

export const ScenarioContext = createContext<ScenarioStoreApi | undefined>(undefined);

export const useScenarioStore = () => {
    const store = useContext(ScenarioContext);
    if (!store) {
        throw new Error('useScenarioStore must be used within a ScenarioContext.Provider');
    }
    return useStore(store);
};

