
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { GripVertical, Save, Palette, Type, LayoutPanelTop } from 'lucide-react';
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Switch } from './ui/switch';

const sectionList = [
    { id: 'about', name: 'About Me', enabled: true },
    { id: 'testimonials', name: 'Testimonials', enabled: true },
    { id: 'courses', name: 'My Courses', enabled: true },
    { id: 'featured', name: 'Featured Content', enabled: true },
    { id: 'contact', name: 'Contact Form', enabled: true },
];

const SortableItem = ({ id, name, enabled, onToggle }: { id: string, name: string, enabled: boolean, onToggle: (id: string) => void }) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-center gap-2 p-3 bg-background border rounded-lg">
            <div {...attributes} {...listeners} className="cursor-grab">
                 <GripVertical className="h-5 w-5 text-muted-foreground" />
            </div>
            <span className="flex-1 font-medium">{name}</span>
            <Switch checked={enabled} onCheckedChange={() => onToggle(id)} />
        </div>
    );
};


export function WebsiteTemplateDesigner({ onClose }: { onClose: () => void }) {
    const [sections, setSections] = useState(sectionList);

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setSections((items) => {
                const oldIndex = items.findIndex(item => item.id === active.id);
                const newIndex = items.findIndex(item => item.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };
    
    const handleToggleSection = (id: string) => {
        setSections(items => items.map(item => item.id === id ? {...item, enabled: !item.enabled } : item));
    }

    return (
        <div className="flex h-full">
            {/* Left Panel - Customization Options */}
            <div className="w-1/3 border-r p-4 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg"><Palette /> Theme</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Primary Color</Label>
                            <Input type="color" defaultValue="#3B82F6" />
                        </div>
                         <div className="space-y-2">
                            <Label>Background Color</Label>
                            <Input type="color" defaultValue="#FFFFFF" />
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg"><Type /> Typography</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <Label>Headline Font</Label>
                            <Input defaultValue="Inter" />
                        </div>
                         <div className="space-y-2">
                            <Label>Body Font</Label>
                            <Input defaultValue="Inter" />
                        </div>
                    </CardContent>
                </Card>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button><Save className="mr-2 h-4 w-4" /> Save Template</Button>
                </div>
            </div>

            {/* Right Panel - Preview & Layout */}
            <div className="w-2/3 p-4 flex flex-col gap-6">
                 <Card className="flex-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg"><LayoutPanelTop /> Section Layout</CardTitle>
                        <CardDescription>Drag to reorder sections, or use the toggle to show/hide them.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={sections} strategy={verticalListSortingStrategy}>
                                <div className="space-y-2">
                                    {sections.map(section => (
                                        <SortableItem 
                                            key={section.id} 
                                            id={section.id} 
                                            name={section.name} 
                                            enabled={section.enabled}
                                            onToggle={handleToggleSection}
                                        />
                                    ))}
                                </div>
                            </SortableContext>
                        </DndContext>
                    </CardContent>
                </Card>

                 <div className="h-1/2 p-4 bg-muted rounded-lg flex items-center justify-center">
                     <p className="text-muted-foreground">A live preview of the custom template would be shown here.</p>
                 </div>
            </div>
        </div>
    );
}
