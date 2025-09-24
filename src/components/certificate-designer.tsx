

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PlusCircle, Text, Image as ImageIcon, Square, Circle, Star, ArrowUpRight, Minus, MousePointer, Layers, Undo, Redo, BringToFront, SendToBack, AlignLeft, AlignCenter, AlignRight, Save, X } from 'lucide-react';
import { Separator } from './ui/separator';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';

const savedTemplates = [
  { id: 'template-1', name: 'Modern Completion', imageUrl: 'https://picsum.photos/seed/cert1/600/400', imageHint: 'certificate modern' },
  { id: 'template-2', name: 'Classic Achievement', imageUrl: 'https://picsum.photos/seed/cert2/600/400', imageHint: 'certificate classic' },
  { id: 'template-3', name: 'Minimalist Recognition', imageUrl: 'https://picsum.photos/seed/cert3/600/400', imageHint: 'certificate minimal' },
];

function DesignerToolbar({ onAddElement }: { onAddElement: (type: string) => void }) {
    const tools = [
        { type: 'text', icon: Text, label: 'Text' },
        { type: 'image', icon: ImageIcon, label: 'Image' },
        { type: 'square', icon: Square, label: 'Rectangle' },
        { type: 'circle', icon: Circle, label: 'Circle' },
        { type: 'star', icon: Star, label: 'Star' },
        { type: 'line', icon: Minus, label: 'Line' },
    ];
    return (
        <Card className="flex flex-col h-full">
            <CardHeader className="p-2 border-b">
                <CardTitle className="text-sm text-center">Toolbox</CardTitle>
            </CardHeader>
            <CardContent className="p-2 grid grid-cols-2 gap-2">
                {tools.map(tool => (
                    <Button key={tool.type} variant="outline" className="flex flex-col h-16" onClick={() => onAddElement(tool.type)}>
                        <tool.icon className="h-6 w-6" />
                        <span className="text-xs mt-1">{tool.label}</span>
                    </Button>
                ))}
            </CardContent>
        </Card>
    )
}

function LayersPanel({ layers, selectedLayer, onSelectLayer }: { layers: any[], selectedLayer: any | null, onSelectLayer: (layer: any) => void }) {
    return (
        <Card className="flex-grow">
            <CardHeader className="p-2 border-b"><CardTitle className="text-sm text-center">Layers</CardTitle></CardHeader>
            <ScrollArea className="h-48">
                <CardContent className="p-1 space-y-1">
                    {layers.map(layer => (
                        <div key={layer.id} className={cn("p-2 text-xs border-l-2 cursor-pointer", selectedLayer?.id === layer.id ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-muted/50')} onClick={() => onSelectLayer(layer)}>
                            <span className="capitalize font-medium">{layer.type}</span>
                        </div>
                    ))}
                     {layers.length === 0 && <p className="text-center text-xs text-muted-foreground p-4">No layers yet.</p>}
                </CardContent>
            </ScrollArea>
        </Card>
    )
}

function PropertiesPanel({ selectedLayer }: { selectedLayer: any | null }) {
    return (
        <Card className="h-full">
            <CardHeader className="p-2 border-b">
                <CardTitle className="text-sm text-center">Properties</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
                {selectedLayer ? (
                    <div className="space-y-4">
                         <h4 className="font-semibold text-center capitalize">{selectedLayer.type} Layer</h4>
                         {selectedLayer.type === 'text' && (
                             <>
                                <div className="space-y-2">
                                    <Label>Font Family</Label>
                                    <Select defaultValue="inter">
                                        <SelectTrigger><SelectValue/></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="inter">Inter</SelectItem>
                                            <SelectItem value="arial">Arial</SelectItem>
                                            <SelectItem value="times">Times New Roman</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="space-y-2"><Label>Size</Label><Input type="number" defaultValue="16" /></div>
                                    <div className="space-y-2"><Label>Color</Label><Input type="color" defaultValue="#000000" className="p-1"/></div>
                                </div>
                                 <div className="space-y-2">
                                     <Label>Alignment</Label>
                                     <div className="flex gap-1">
                                        <Button variant="outline" size="icon"><AlignLeft/></Button>
                                        <Button variant="outline" size="icon"><AlignCenter/></Button>
                                        <Button variant="outline" size="icon"><AlignRight/></Button>
                                     </div>
                                 </div>
                             </>
                         )}
                         {(selectedLayer.type === 'square' || selectedLayer.type === 'circle' || selectedLayer.type === 'star') && (
                             <>
                                <div className="space-y-2"><Label>Fill Color</Label><Input type="color" defaultValue="#cccccc" className="p-1"/></div>
                                 <div className="space-y-2"><Label>Stroke Color</Label><Input type="color" defaultValue="#333333" className="p-1"/></div>
                                 <div className="space-y-2"><Label>Stroke Width</Label><Input type="number" defaultValue="1" /></div>
                             </>
                         )}
                         <Separator />
                         <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-2"><Label>X</Label><Input type="number" defaultValue="150" /></div>
                            <div className="space-y-2"><Label>Y</Label><Input type="number" defaultValue="100" /></div>
                         </div>
                         <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-2"><Label>W</Label><Input type="number" defaultValue="200" /></div>
                            <div className="space-y-2"><Label>H</Label><Input type="number" defaultValue="50" /></div>
                         </div>
                    </div>
                ) : (
                    <div className="text-center text-sm text-muted-foreground h-full flex items-center justify-center">
                        Select a layer to see its properties.
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function CanvasArea({ layers, selectedLayer, onSelectLayer }: { layers: any[], selectedLayer: any, onSelectLayer: (layer: any) => void }) {
    return (
        <div className="w-full h-full bg-muted/50 flex flex-col items-center justify-center p-4 rounded-lg relative overflow-auto">
            {/* Main Canvas */}
            <div className="w-[420mm] h-[297mm] bg-white shadow-lg relative flex-shrink-0 origin-center my-auto">
                 {/* Bleed and Safety Margins */}
                <div className="absolute inset-[8mm] border border-dashed border-blue-400 pointer-events-none" />
                <div className="absolute inset-[12mm] border border-dashed border-green-500 pointer-events-none" />

                {/* Render Layers */}
                {layers.map(layer => (
                    <div 
                        key={layer.id} 
                        className={cn(
                            "absolute border border-dashed border-transparent hover:border-blue-500 cursor-pointer",
                            selectedLayer?.id === layer.id && "border-blue-500"
                        )}
                        style={{
                            left: `${layer.x}px`,
                            top: `${layer.y}px`,
                            width: `${layer.width}px`,
                            height: `${layer.height}px`,
                            zIndex: layer.zIndex
                        }}
                        onClick={(e) => { e.stopPropagation(); onSelectLayer(layer); }}
                    >
                        <div className="w-full h-full flex items-center justify-center p-2 box-border">
                            {layer.type === 'text' && <span className="truncate">{layer.content}</span>}
                            {layer.type === 'square' && <div className="w-full h-full bg-gray-300" />}
                             {layer.type === 'image' && <ImageIcon className="w-1/2 h-1/2 text-gray-400" />}
                        </div>
                    </div>
                ))}
            </div>
             <p className="text-xs text-muted-foreground absolute bottom-2">This is a UI simulation of a canvas editor. Drag &amp; drop is not implemented.</p>
        </div>
    )
}

function DesignerHeader({ onClose }: { onClose: () => void; }) {
    return (
        <div className="flex items-center justify-between p-2 border-b bg-muted/20">
             <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">Certificate Designer</h3>
            </div>
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><Undo /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Redo /></Button>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button onClick={onClose}><Save className="mr-2 h-4 w-4" />Save Template</Button>
            </div>
        </div>
    )
}


export function SavedTemplatesGallery() {
    return (
        <div className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedTemplates.map(template => (
                    <Card key={template.id} className="group cursor-pointer hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                        <div className="relative aspect-video">
                        <Image
                            src={template.imageUrl}
                            alt={template.name}
                            fill
                            className="object-cover rounded-t-lg"
                            data-ai-hint={template.imageHint}
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button>Use Template</Button>
                        </div>
                        </div>
                        <div className="p-4">
                        <h3 className="font-semibold">{template.name}</h3>
                        </div>
                    </CardContent>
                    </Card>
                ))}
            </div>

            {savedTemplates.length === 0 && (
                <div className="text-center py-20 border-dashed border-2 rounded-lg">
                    <p className="text-muted-foreground">No templates saved yet.</p>
                </div>
            )}
        </div>
    );
}


export function CertificateDesigner({ onClose }: { onClose: () => void }) {
  const [layers, setLayers] = useState<any[]>([]);
  const [selectedLayer, setSelectedLayer] = useState<any | null>(null);

  const addElement = (type: string) => {
      const newLayer = {
          id: `${type}-${Date.now()}`,
          type,
          x: 100,
          y: 80,
          width: 200,
          height: 50,
          rotation: 0,
          content: 'New Text Layer',
          zIndex: layers.length + 1
      };
      setLayers([...layers, newLayer]);
      setSelectedLayer(newLayer);
  }
  
  return (
    <div className="flex flex-col h-full bg-background">
        <DesignerHeader onClose={onClose} />
        <div className="flex-grow grid grid-cols-[240px_1fr_280px] gap-2 p-2 overflow-hidden">
            {/* Left Panels */}
            <div className="flex flex-col gap-2">
                <DesignerToolbar onAddElement={addElement} />
                <LayersPanel layers={layers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />
            </div>

            {/* Center Canvas */}
            <div className="bg-muted rounded-lg flex items-center justify-center overflow-auto">
                <CanvasArea layers={layers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />
            </div>

            {/* Right Properties Panel */}
            <ScrollArea>
                <PropertiesPanel selectedLayer={selectedLayer}/>
            </ScrollArea>
        </div>
    </div>
  );
}

    

    