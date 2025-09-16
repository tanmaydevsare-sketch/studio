
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { PlusCircle, Trash2, GripVertical } from "lucide-react";
import { ScrollArea } from '../ui/scroll-area';

interface OrderItem {
    id: string;
    text: string;
}

interface OrderingLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function OrderingLessonEditor({ content, onContentChange }: OrderingLessonEditorProps) {
    const [items, setItems] = useState<OrderItem[]>(content?.items || []);

    const updateContent = (newItems: OrderItem[]) => {
        setItems(newItems);
        onContentChange({ ...content, items: newItems });
    };

    const addItem = () => {
        const newItem: OrderItem = {
            id: `item-${Date.now()}`,
            text: `Item ${items.length + 1}`
        };
        updateContent([...items, newItem]);
    };

    const updateItem = (id: string, text: string) => {
        const newItems = items.map(item => item.id === id ? { ...item, text } : item);
        updateContent(newItems);
    };
    
    const deleteItem = (id: string) => {
        updateContent(items.filter(item => item.id !== id));
    };

    return (
         <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>Ordering Activity Builder</CardTitle>
                    <CardDescription>Create a list of items that students must drag into the correct order. The order here is the correct answer.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Button onClick={addItem} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                    </Button>
                </CardContent>
            </Card>

            {items.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Ordered Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[40vh] pr-4">
                            <div className="space-y-2">
                                {items.map((item, index) => (
                                    <div key={item.id} className="flex items-center gap-2 p-2 border rounded-lg bg-muted/50">
                                        <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                        <span className="font-bold text-sm">{index + 1}.</span>
                                        <Input
                                            value={item.text}
                                            onChange={e => updateItem(item.id, e.target.value)}
                                        />
                                        <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            )}
             <p className="text-xs text-muted-foreground pt-2">The editor for this lesson type is a placeholder. The interactive experience is not yet implemented.</p>
        </div>
    );
}
