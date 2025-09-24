

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PlusCircle, Text, Image as ImageIcon, Square, Circle, Star, ArrowUpRight, Minus, MousePointer, Layers, Undo, Redo, BringToFront, SendToBack, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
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
                <CardTitle className="text-base text-center">Toolbox</CardTitle>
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

function DesignerPropertiesPanel({ selectedLayer }: { selectedLayer: any | null }) {
    return (
        <Card className="h-full">
            <CardHeader className="p-2 border-b">
                <CardTitle className="text-base text-center">Properties</CardTitle>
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

function CanvaPlaceholder({ layers, selectedLayer, onSelectLayer }: { layers: any[], selectedLayer: any, onSelectLayer: (layer: any) => void }) {
    return (
        <div className="w-full h-full bg-muted/50 flex flex-col items-center justify-center p-4 rounded-lg relative overflow-hidden">
            {/* Main Canvas */}
            <div className="w-[420mm] h-[297mm] max-w-full max-h-full bg-white shadow-lg relative scale-[0.2] sm:scale-[0.3] md:scale-[0.4] lg:scale-[0.5] origin-center">
                 {/* Bleed and Safety Margins */}
                <div className="absolute inset-[8mm] border border-dashed border-blue-400" />
                <div className="absolute inset-[12mm] border border-dashed border-green-500" />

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

function DesignerHeader() {
    return (
        <div className="flex items-center justify-between p-1 border-b bg-muted/20">
            <div className="flex items-center gap-1">
                <Select defaultValue="a4-landscape">
                    <SelectTrigger className="h-8 w-auto text-xs"><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="a4-landscape">A4 Landscape</SelectItem>
                        <SelectItem value="a4-portrait">A4 Portrait</SelectItem>
                        <SelectItem value="us-letter-landscape">US Letter Landscape</SelectItem>
                         <SelectItem value="us-letter-portrait">US Letter Portrait</SelectItem>
                    </SelectContent>
                </Select>
                <span className="text-xs text-muted-foreground">420 x 297 mm</span>
            </div>
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8"><Undo /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Redo /></Button>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Zoom:</span>
                 <Select defaultValue="50">
                    <SelectTrigger className="h-8 w-[80px] text-xs"><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="25">25%</SelectItem>
                        <SelectItem value="50">50%</SelectItem>
                        <SelectItem value="75">75%</SelectItem>
                        <SelectItem value="100">100%</SelectItem>
                    </SelectContent>
                </Select>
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
        <DialogHeader className="p-4">
            <DialogTitle>Certificate Designer</DialogTitle>
        </DialogHeader>
        <DesignerHeader />
        <div className="flex-grow grid grid-cols-[80px_1fr_280px] gap-2 p-2 overflow-hidden">
            {/* Left Toolbar */}
            <div className="flex flex-col gap-2">
                <DesignerToolbar onAddElement={addElement} />
                <Card className="flex-grow">
                    <CardHeader className="p-2 border-b"><CardTitle className="text-base text-center">Layers</CardTitle></CardHeader>
                    <ScrollArea className="h-48">
                        <CardContent className="p-1 space-y-1">
                            {layers.map(layer => (
                                <div key={layer.id} className={cn("p-2 text-xs border-l-2 cursor-pointer", selectedLayer?.id === layer.id ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-muted/50')} onClick={() => setSelectedLayer(layer)}>
                                    <span className="capitalize font-medium">{layer.type}</span>
                                </div>
                            ))}
                        </CardContent>
                    </ScrollArea>
                </Card>
            </div>

            {/* Center Canvas */}
            <div className="bg-muted rounded-lg flex items-center justify-center overflow-auto">
                <CanvaPlaceholder layers={layers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />
            </div>

            {/* Right Properties Panel */}
            <ScrollArea>
                <DesignerPropertiesPanel selectedLayer={selectedLayer}/>
            </ScrollArea>
        </div>
        <div className="flex-shrink-0 flex justify-end gap-2 p-4 border-t">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button onClick={onClose}>Save Template</Button>
        </div>
    </div>
  );
}

    