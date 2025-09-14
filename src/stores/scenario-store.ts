

'use client';

import { createStore, useStore, type StoreApi } from 'zustand';
import { produce } from 'immer';
import type { ScenarioContent, Scene, ScenarioObject } from '@/lib/types';
import { createContext, useContext } from 'react';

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
    load: (content: ScenarioContent) => void;
    undo: () => void;
    redo: () => void;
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

export const createScenarioStore = (initialContent?: ScenarioContent) => {
    return createStore<StateWithHistory & ScenarioActions>((set, get) => {
        const setStateWithHistory = (fn: (state: ScenarioState) => void | ScenarioState) => {
            const currentPresent = get().present;
            const newPresent = produce(currentPresent, fn);

            if (JSON.stringify(currentPresent) !== JSON.stringify(newPresent)) {
                set(state => ({
                    past: [...state.past, state.present],
                    present: newPresent,
                    future: []
                }));
            } else {
                 // Even if the state is the same, we might need to update for transient state changes
                set({ present: newPresent });
            }
        };

        const initialState: ScenarioState = {
            ...(initialContent && initialContent.scenes && Object.keys(initialContent.scenes).length > 0 ? initialContent : defaultContent),
            activeSceneId: initialContent?.startSceneId || defaultContent.startSceneId,
            selectedObjectIds: [],
        };
        
        // Ensure activeSceneId is valid
        if (!initialState.scenes[initialState.activeSceneId]) {
            initialState.activeSceneId = initialState.startSceneId;
        }

        return {
            past: [],
            present: initialState,
            future: [],
            load: (content: ScenarioContent) => {
                const newPresent: ScenarioState = {
                    ...(content && content.scenes && Object.keys(content.scenes).length > 0 ? content : defaultContent),
                    activeSceneId: content?.startSceneId || defaultContent.startSceneId,
                    selectedObjectIds: [],
                };
                 if (!newPresent.scenes[newPresent.activeSceneId]) {
                    newPresent.activeSceneId = newPresent.startSceneId;
                }
                set({
                    past: [],
                    present: newPresent,
                    future: [],
                });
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
            addScene: () => setStateWithHistory(state => {
                const newId = `scene-${Date.now()}`;
                state.scenes[newId] = { id: newId, name: `New Scene ${Object.keys(state.scenes).length + 1}`, objects: {}, objectOrder: [] };
                state.activeSceneId = newId;
                state.selectedObjectIds = [];
            }),
            deleteScene: (sceneId: string) => setStateWithHistory(state => {
                if (Object.keys(state.scenes).length <= 1) return;
                delete state.scenes[sceneId];
                if (state.startSceneId === sceneId) {
                    state.startSceneId = Object.keys(state.scenes)[0];
                }
                if (state.activeSceneId === sceneId) {
                    state.activeSceneId = state.startSceneId;
                    state.selectedObjectIds = [];
                }
            }),
            addObject: (type: ScenarioObject['type']) => setStateWithHistory(state => {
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
            }),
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
            updateObject: (objectId: string, props: Partial<ScenarioObject>) => setStateWithHistory(state => {
                const activeScene = state.scenes[state.activeSceneId];
                if (activeScene?.objects[objectId]) {
                    Object.assign(activeScene.objects[objectId], props);
                }
            }),
            deleteObject: (objectId: string) => setStateWithHistory(state => {
                const activeScene = state.scenes[state.activeSceneId];
                if (activeScene) {
                    delete activeScene.objects[objectId];
                    activeScene.objectOrder = activeScene.objectOrder.filter(id => id !== objectId);
                    state.selectedObjectIds = state.selectedObjectIds.filter(id => id !== objectId);
                }
            }),
            updateObjectOrder: (newOrder: string[]) => setStateWithHistory(state => {
                const activeScene = state.scenes[state.activeSceneId];
                if (activeScene) {
                    activeScene.objectOrder = newOrder;
                }
            }),
            alignObjects: (direction) => setStateWithHistory(state => {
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
                        selectedObjects.forEach(o => { scene.objects[o.id].x = center - o.width / 2 });
                        break;
                    }
                    case 'center-vertical': {
                        const totalHeight = Math.max(...selectedObjects.map(o => o.y + o.height)) - Math.min(...selectedObjects.map(o => o.y));
                        const middle = Math.min(...selectedObjects.map(o => o.y)) + totalHeight / 2;
                        selectedObjects.forEach(o => { scene.objects[o.id].y = middle - o.height / 2 });
                        break;
                    }
                }
            }),
            moveLayers: (direction) => setStateWithHistory(state => {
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
            }),
        };
    });
};

export const ScenarioContext = createContext<StoreApi<StateWithHistory & ScenarioActions> | undefined>(undefined);

export const useScenarioStore = () => {
    const store = useContext(ScenarioContext);
    if (!store) {
        throw new Error('useScenarioStore must be used within a ScenarioContext.Provider');
    }
    return useStore(store);
}
