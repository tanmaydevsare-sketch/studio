

'use client';

import { createStore, useStore, type StoreApi } from 'zustand';
import { produce } from 'immer';
import type { ScenarioContent, Scene, ScenarioObject } from '@/lib/types';
import { createContext, useContext } from 'react';
import { arrayMove } from '@dnd-kit/sortable';


export type ScenarioState = {
    scenes: Record<string, Scene>;
    startSceneId: string;
    variables: Record<string, 'string' | 'number' | 'boolean'>;
    activeSceneId: string;
    selectedObjectIds: string[];
};

type StateWithHistory = {
    past: ScenarioState[];
    present: ScenarioState;
    future: ScenarioState[];
};

export type ScenarioActions = {
    undo: () => void;
    redo: () => void;
    load: (content: Partial<ScenarioContent>) => void;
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
};

const defaultContent: ScenarioContent = {
    scenes: { 'scene-1': { id: 'scene-1', name: 'Start Scene', objects: {}, objectOrder: [] } },
    startSceneId: 'scene-1',
    variables: {}
};

export const createScenarioStore = (initialContent?: Partial<ScenarioContent>) => {
    
    return createStore<StateWithHistory & ScenarioActions>((set, get) => {
        const initialState: ScenarioState = {
            scenes: initialContent?.scenes && Object.keys(initialContent.scenes).length > 0 ? initialContent.scenes : defaultContent.scenes,
            startSceneId: initialContent?.startSceneId || defaultContent.startSceneId,
            variables: initialContent?.variables || defaultContent.variables,
            activeSceneId: initialContent?.startSceneId || defaultContent.startSceneId,
            selectedObjectIds: [],
        };
    
        if (!initialState.scenes[initialState.activeSceneId]) {
            initialState.activeSceneId = initialState.startSceneId;
        }


        return {
            past: [],
            present: initialState,
            future: [],
            load: (content: Partial<ScenarioContent>) => {
                 const loadedState: ScenarioState = {
                    ...(content && content.scenes && Object.keys(content.scenes).length > 0 ? content : defaultContent),
                    activeSceneId: content?.startSceneId || defaultContent.startSceneId,
                    selectedObjectIds: [],
                } as ScenarioState;

                if (!loadedState.scenes[loadedState.activeSceneId]) {
                    loadedState.activeSceneId = loadedState.startSceneId;
                }
                set({ past: [], present: loadedState, future: [] });
            },
            undo: () => set(state => {
                if (state.past.length > 0) {
                    const newPresent = state.past[state.past.length - 1];
                    const newPast = state.past.slice(0, state.past.length - 1);
                    return {
                        past: newPast,
                        present: newPresent,
                        future: [state.present, ...state.future]
                    };
                }
                return state;
            }),
            redo: () => set(state => {
                if (state.future.length > 0) {
                    const newPresent = state.future[0];
                    const newFuture = state.future.slice(1);
                    return {
                        past: [...state.past, state.present],
                        present: newPresent,
                        future: newFuture
                    }
                }
                return state;
            }),
            setActiveSceneId: (sceneId: string) => set(produce((state: StateWithHistory) => {
                state.present.activeSceneId = sceneId;
                state.present.selectedObjectIds = [];
            })),
            addScene: () => set(produce((state: StateWithHistory) => {
                const { present } = state;
                const newId = `scene-${Date.now()}`;
                present.scenes[newId] = { id: newId, name: `New Scene ${Object.keys(present.scenes).length + 1}`, objects: {}, objectOrder: [] };
                present.activeSceneId = newId;
                present.selectedObjectIds = [];
                state.past.push(state.present);
                state.future = [];
            })),
            deleteScene: (sceneId: string) => set(produce((state: StateWithHistory) => {
                const { present } = state;
                if (Object.keys(present.scenes).length <= 1) return;
                delete present.scenes[sceneId];
                if (present.startSceneId === sceneId) {
                    present.startSceneId = Object.keys(present.scenes)[0];
                }
                if (present.activeSceneId === sceneId) {
                    present.activeSceneId = present.startSceneId;
                    present.selectedObjectIds = [];
                }
                state.past.push(state.present);
                state.future = [];
            })),
            addObject: (type: ScenarioObject['type']) => set(produce((state: StateWithHistory) => {
                const { present } = state;
                const newId = `obj-${Date.now()}`;
                const newObject: ScenarioObject = {
                    id: newId, type, content: `New ${type}`,
                    x: 50, y: 50, width: type === 'button' ? 150 : 200, height: 50
                };
                const activeScene = present.scenes[present.activeSceneId];
                if (activeScene) {
                    activeScene.objects[newId] = newObject;
                    activeScene.objectOrder.push(newId);
                    present.selectedObjectIds = [newId];
                }
                state.past.push(state.present);
                state.future = [];
            })),
            selectObject: (objectId: string, multi = false) => set(produce((state: StateWithHistory) => {
                const { selectedObjectIds } = state.present;
                if (multi) {
                    if (selectedObjectIds.includes(objectId)) {
                        state.present.selectedObjectIds = selectedObjectIds.filter(id => id !== objectId);
                    } else {
                        state.present.selectedObjectIds.push(objectId);
                    }
                } else {
                    state.present.selectedObjectIds = [objectId];
                }
            })),
            deselectAllObjects: () => set(produce((state: StateWithHistory) => {
                state.present.selectedObjectIds = [];
            })),
            updateObject: (objectId: string, props: Partial<ScenarioObject>) => set(produce((state: StateWithHistory) => {
                const activeScene = state.present.scenes[state.present.activeSceneId];
                if (activeScene?.objects[objectId]) {
                    Object.assign(activeScene.objects[objectId], props);
                }
                state.past.push(state.present);
                state.future = [];
            })),
            deleteObject: (objectId: string) => set(produce((state: StateWithHistory) => {
                const activeScene = state.present.scenes[state.present.activeSceneId];
                if (activeScene) {
                    delete activeScene.objects[objectId];
                    activeScene.objectOrder = activeScene.objectOrder.filter(id => id !== objectId);
                    state.present.selectedObjectIds = state.present.selectedObjectIds.filter(id => id !== objectId);
                }
                state.past.push(state.present);
                state.future = [];
            })),
            updateObjectOrder: (newOrder: string[]) => set(produce((state: StateWithHistory) => {
                const activeScene = state.present.scenes[state.present.activeSceneId];
                if (activeScene) {
                    activeScene.objectOrder = newOrder;
                }
                state.past.push(state.present);
                state.future = [];
            })),
            alignObjects: (direction) => set(produce((state: StateWithHistory) => {
                const { scenes, activeSceneId, selectedObjectIds } = state.present;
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
                 state.past.push(state.present);
                 state.future = [];
            })),
            moveLayers: (direction) => set(produce((state: StateWithHistory) => {
                const scene = state.present.scenes[state.present.activeSceneId];
                if (!scene || state.present.selectedObjectIds.length === 0) return;

                const order = [...scene.objectOrder];
                
                const move = (arr: string[], from: number, to: number) => {
                    const item = arr.splice(from, 1)[0];
                    arr.splice(to, 0, item);
                };

                const sortedSelected = [...state.present.selectedObjectIds].sort((a,b) => order.indexOf(a) - order.indexOf(b));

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
                state.past.push(state.present);
                state.future = [];
            })),
        };
    });
};

export const ScenarioContext = createContext<ReturnType<typeof createScenarioStore> | undefined>(undefined);

export const useScenarioStore = () => {
    const store = useContext(ScenarioContext);
    if (!store) {
        throw new Error('useScenarioStore must be used within a ScenarioContext.Provider');
    }
    return useStore(store);
};
