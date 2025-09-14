
import { create } from 'zustand';
import { produce } from 'immer';
import type { ScenarioContent, Scene, ScenarioObject } from '@/lib/types';

type ScenarioState = ScenarioContent & {
    activeSceneId: string;
    selectedObjectIds: string[];
};

type StateWithHistory = {
    past: ScenarioState[];
    present: ScenarioState;
    future: ScenarioState[];
};

type ScenarioActions = {
    load: (content: ScenarioContent) => void;
    undo: () => void;
    redo: () => void;
    // Scene actions
    addScene: () => void;
    setActiveSceneId: (sceneId: string) => void;
    deleteScene: (sceneId: string) => void;
    // Object actions
    addObject: (type: ScenarioObject['type']) => void;
    selectObject: (objectId: string, multi?: boolean) => void;
    deselectAllObjects: () => void;
    updateObject: (objectId: string, props: Partial<ScenarioObject>) => void;
    deleteObject: (objectId: string) => void;
    updateObjectOrder: (newOrder: string[]) => void;
    alignObjects: (direction: 'left' | 'right' | 'top' | 'bottom' | 'center-horizontal' | 'center-vertical') => void;
    moveLayers: (direction: 'forward' | 'backward' | 'front' | 'back') => void;
};

const useStore = create<StateWithHistory & { _setState: (fn: (state: StateWithHistory) => void) => void }>(set => ({
    past: [],
    present: {
        scenes: {},
        startSceneId: '',
        variables: {},
        activeSceneId: '',
        selectedObjectIds: [],
    },
    future: [],
    _setState: (fn) => set(produce(fn)),
}));

const record = (fn: (state: ScenarioState) => void) => {
    const { present, _setState } = useStore.getState();
    _setState(state => {
        state.past.push(present);
        state.future = [];
        fn(state.present);
    });
};

export const useScenarioStore = {
    ...useStore.getState(),
    subscribe: useStore.subscribe,
    getState: useStore.getState,

    load: (content: ScenarioContent) => {
        useStore.getState()._setState(state => {
            state.past = [];
            state.future = [];
            state.present = {
                ...content,
                activeSceneId: content.startSceneId,
                selectedObjectIds: [],
            };
        });
    },

    undo: () => {
        useStore.getState()._setState(state => {
            if (state.past.length > 0) {
                const newPresent = state.past.pop()!;
                state.future.unshift(state.present);
                state.present = newPresent;
            }
        });
    },
    
    redo: () => {
        useStore.getState()._setState(state => {
            if (state.future.length > 0) {
                const newPresent = state.future.shift()!;
                state.past.push(state.present);
                state.present = newPresent;
            }
        });
    },

    setActiveSceneId: (sceneId: string) => {
        useStore.getState()._setState(state => {
            state.present.activeSceneId = sceneId;
            state.present.selectedObjectIds = [];
        });
    },

    addScene: () => record(state => {
        const newId = `scene-${Date.now()}`;
        state.scenes[newId] = { id: newId, name: `New Scene ${Object.keys(state.scenes).length + 1}`, objects: {}, objectOrder: [] };
        state.activeSceneId = newId;
        state.selectedObjectIds = [];
    }),
    
    deleteScene: (sceneId: string) => record(state => {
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

    addObject: (type: ScenarioObject['type']) => record(state => {
        const newId = `obj-${Date.now()}`;
        const newObject: ScenarioObject = {
            id: newId, type, content: `New ${type}`,
            x: 50, y: 50, width: type === 'button' ? 150 : 200, height: 50
        };
        const activeScene = state.scenes[state.activeSceneId];
        if (activeScene) {
            activeScene.objects[newId] = newObject;
            activeScene.objectOrder.push(newId);
        }
    }),

    selectObject: (objectId: string, multi = false) => {
        useStore.getState()._setState(state => {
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
        });
    },

    deselectAllObjects: () => {
         useStore.getState()._setState(state => {
            state.present.selectedObjectIds = [];
        });
    },

    updateObject: (objectId: string, props: Partial<ScenarioObject>) => record(state => {
        const activeScene = state.scenes[state.activeSceneId];
        if (activeScene?.objects[objectId]) {
            Object.assign(activeScene.objects[objectId], props);
        }
    }),

    deleteObject: (objectId: string) => record(state => {
        const activeScene = state.scenes[state.activeSceneId];
        if (activeScene?.objects[objectId]) {
            delete activeScene.objects[objectId];
            activeScene.objectOrder = activeScene.objectOrder.filter(id => id !== objectId);
        }
    }),

    updateObjectOrder: (newOrder: string[]) => record(state => {
        const activeScene = state.scenes[state.activeSceneId];
        if (activeScene) {
            activeScene.objectOrder = newOrder;
        }
    }),

    alignObjects: (direction) => record(state => {
        const { scenes, activeSceneId, selectedObjectIds } = state;
        const scene = scenes[activeSceneId];
        if (!scene || selectedObjectIds.length < 2) return;

        const selectedObjects = selectedObjectIds.map(id => scene.objects[id]);
        
        switch (direction) {
            case 'left': {
                const minX = Math.min(...selectedObjects.map(o => o.x));
                selectedObjects.forEach(o => o.x = minX);
                break;
            }
            // Implement other alignment logic here
            case 'right': {
                const maxX = Math.max(...selectedObjects.map(o => o.x + o.width));
                selectedObjects.forEach(o => o.x = maxX - o.width);
                break;
            }
             case 'top': {
                const minY = Math.min(...selectedObjects.map(o => o.y));
                selectedObjects.forEach(o => o.y = minY);
                break;
            }
            case 'bottom': {
                const maxY = Math.max(...selectedObjects.map(o => o.y + o.height));
                selectedObjects.forEach(o => o.y = maxY - o.height);
                break;
            }
            case 'center-horizontal': {
                 const totalWidth = Math.max(...selectedObjects.map(o => o.x + o.width)) - Math.min(...selectedObjects.map(o => o.x));
                 const center = Math.min(...selectedObjects.map(o => o.x)) + totalWidth / 2;
                 selectedObjects.forEach(o => o.x = center - o.width / 2);
                 break;
            }
            case 'center-vertical': {
                 const totalHeight = Math.max(...selectedObjects.map(o => o.y + o.height)) - Math.min(...selectedObjects.map(o => o.y));
                 const middle = Math.min(...selectedObjects.map(o => o.y)) + totalHeight / 2;
                 selectedObjects.forEach(o => o.y = middle - o.height / 2);
                 break;
            }
        }
    }),

    moveLayers: (direction) => record(state => {
        const scene = state.scenes[state.activeSceneId];
        if (!scene || state.selectedObjectIds.length === 0) return;

        const order = [...scene.objectOrder];
        const selected = new Set(state.selectedObjectIds);
        
        const move = (arr: string[], from: number, to: number) => {
            const item = arr.splice(from, 1)[0];
            arr.splice(to, 0, item);
        };

        state.selectedObjectIds.forEach(id => {
            const currentIndex = order.indexOf(id);
            if (currentIndex === -1) return;

            switch (direction) {
                case 'front':
                    move(order, currentIndex, order.length - 1);
                    break;
                case 'back':
                    move(order, currentIndex, 0);
                    break;
                case 'forward':
                    if (currentIndex < order.length - 1) {
                       move(order, currentIndex, currentIndex + 1);
                    }
                    break;
                case 'backward':
                    if (currentIndex > 0) {
                        move(order, currentIndex, currentIndex - 1);
                    }
                    break;
            }
        });
        scene.objectOrder = order;
    }),
};
