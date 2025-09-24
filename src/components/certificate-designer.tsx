

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { PlusCircle, Text, Image as ImageIcon, Square, Trash2, Save, X, Layers, Star, Circle, MousePointer } from 'lucide-react';
import { Separator } from './ui/separator';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { DialogTrigger } from './ui/dialog';

const savedTemplates = [
  { id: 'template-1', name: 'Modern Completion', imageUrl: 'https://picsum.photos/seed/cert1/600/400', imageHint: 'certificate modern' },
  { id: 'template-2', name: 'Classic Achievement', imageUrl: 'https://picsum.photos/seed/cert2/600/400', imageHint: 'certificate classic' },
  { id: 'template-3', name: 'Minimalist Recognition', imageUrl: 'https://picsum.photos/seed/cert3/600/400', imageHint: 'certificate minimal' },
];

export function SavedTemplatesGallery() {
    return (
        <div className="space-y-4">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedTemplates.map(template => (
                    <DialogTrigger asChild key={template.id}>
                        <Card className="group cursor-pointer hover:shadow-lg transition-shadow">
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
                    </DialogTrigger>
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

const tools = [
    { type: 'select', icon: MousePointer, label: 'Select' },
    { type: 'text', icon: Text, label: 'Add Text' },
    { type: 'image', icon: ImageIcon, label: 'Add Image' },
    { type: 'square', icon: Square, label: 'Add Rectangle' },
    { type: 'circle', icon: Circle, label: 'Add Circle' },
    { type: 'star', icon: Star, label: 'Add Star' },
];

const DesignerToolbar = ({ onAddElement }: { onAddElement: (type: string) => void }) => (
    <Card>
        <CardHeader className="p-2"><CardTitle className="text-sm text-center">Tools</CardTitle></CardHeader>
        <CardContent className="p-2 flex flex-col items-center gap-1">
            {tools.map(tool => (
                <Button key={tool.type} variant="ghost" size="icon" className="h-10 w-10" onClick={() => onAddElement(tool.type)}>
                    <tool.icon className="h-5 w-5" />
                </Button>
            ))}
        </CardContent>
    </Card>
);

const LayersPanel = ({ layers, selectedLayer, onSelectLayer, onDeleteLayer }: {
    layers: any[],
    selectedLayer: any | null,
    onSelectLayer: (layer: any) => void,
    onDeleteLayer: (layerId: string) => void
}) => (
    <Card className="flex flex-col">
        <CardHeader className="p-2"><CardTitle className="text-sm text-center">Layers</CardTitle></CardHeader>
        <CardContent className="p-2 flex-grow">
            <ScrollArea className="h-full">
                <div className="space-y-1">
                    {layers.map(layer => (
                        <div key={layer.id} className={cn("group flex items-center justify-between p-2 text-sm rounded-md cursor-pointer", selectedLayer?.id === layer.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted')} onClick={() => onSelectLayer(layer)}>
                            <span className="capitalize font-medium truncate">{layer.name}</span>
                            <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={(e) => { e.stopPropagation(); onDeleteLayer(layer.id); }}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                    {layers.length === 0 && <p className="text-center text-xs text-muted-foreground p-4">No layers.</p>}
                </div>
            </ScrollArea>
        </CardContent>
    </Card>
);

const PropertiesPanel = ({ selectedLayer }: { selectedLayer: any | null }) => (
     <Card className="flex flex-col">
         <CardHeader className="p-2"><CardTitle className="text-sm text-center">Properties</CardTitle></CardHeader>
        <CardContent className="p-4 flex-grow">
            <ScrollArea className="h-full pr-2">
                {selectedLayer ? (
                    <div className="space-y-4">
                          <h4 className="font-semibold text-center capitalize">{selectedLayer.name}</h4>
                          <Separator />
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
                              </>
                          )}
                          {(selectedLayer.type === 'square' || selectedLayer.type === 'circle' || selectedLayer.type === 'star') && (
                              <>
                                <div className="space-y-2"><Label>Fill Color</Label><Input type="color" defaultValue="#cccccc" className="p-1"/></div>
                              </>
                          )}
                          <Separator />
                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-2"><Label>X</Label><Input type="number" value={selectedLayer.x} readOnly /></div>
                            <div className="space-y-2"><Label>Y</Label><Input type="number" value={selectedLayer.y} readOnly /></div>
                          </div>
                           <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-2"><Label>Width</Label><Input type="number" value={selectedLayer.width} readOnly /></div>
                            <div className="space-y-2"><Label>Height</Label><Input type="number" value={selectedLayer.height} readOnly /></div>
                          </div>
                           <div className="space-y-2">
                             <Label>Rotation</Label>
                             <Input type="number" value={selectedLayer.rotation} readOnly />
                           </div>
                    </div>
                ) : (
                    <div className="text-center text-sm text-muted-foreground h-full flex items-center justify-center p-8">
                        Select an element to see its properties.
                    </div>
                )}
            </ScrollArea>
        </CardContent>
    </Card>
);

const CanvasArea = ({ layers, selectedLayer, onSelectLayer }: { layers: any[], selectedLayer: any | null, onSelectLayer: (layer: any) => void }) => (
    <div className="h-full w-full bg-muted flex items-center justify-center overflow-auto p-4 rounded-lg">
        <div className="w-[842px] h-[595px] bg-white shadow-lg relative flex-shrink-0" onClick={() => onSelectLayer(null)}>
            {/* A4 paper size at 96 DPI */}
            <div className="absolute inset-0 border border-gray-200">
                {layers.map(layer => (
                    <div 
                        key={layer.id} 
                        className={cn(
                            "absolute border border-dashed border-transparent hover:border-blue-500 cursor-pointer",
                            selectedLayer?.id === layer.id && "border-blue-500 bg-blue-500/10"
                        )}
                        style={{
                            left: `${layer.x}px`,
                            top: `${layer.y}px`,
                            width: `${layer.width}px`,
                            height: `${layer.height}px`,
                            transform: `rotate(${layer.rotation}deg)`,
                            zIndex: layer.zIndex,
                        }}
                        onClick={(e) => { e.stopPropagation(); onSelectLayer(layer); }}
                    >
                        <div className="w-full h-full flex items-center justify-center p-2 box-border">
                            {layer.type === 'text' && <span className="truncate">{layer.content}</span>}
                            {layer.type === 'square' && <div className="w-full h-full bg-gray-300" />}
                            {layer.type === 'image' && <ImageIcon className="w-1/2 h-1/2 text-gray-400" />}
                            {layer.type === 'circle' && <div className="w-full h-full bg-gray-300 rounded-full" />}
                            {layer.type === 'star' && <Star className="w-full h-full text-gray-300 fill-current" />}
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-xs text-muted-foreground absolute bottom-2 left-2">This is a UI simulation. Drag & drop is not implemented.</p>
        </div>
    </div>
);


export function CertificateDesigner({ onClose }: { onClose: () => void }) {
  const [layers, setLayers] = useState<any[]>([]);
  const [selectedLayer, setSelectedLayer] = useState<any | null>(null);

  const addElement = (type: string) => {
      if (type === 'select') return;
      const newLayer = {
          id: `${type}-${Date.now()}`,
          type,
          name: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
          x: 100,
          y: 80,
          width: type === 'text' ? 300 : 150,
          height: type === 'text' ? 50 : 150,
          rotation: 0,
          content: 'New Text Layer',
          zIndex: layers.length + 1
      };
      setLayers([...layers, newLayer]);
      setSelectedLayer(newLayer);
  }
  
  const deleteLayer = (layerId: string) => {
      setLayers(prev => prev.filter(l => l.id !== layerId));
      if (selectedLayer?.id === layerId) {
          setSelectedLayer(null);
      }
  }

  return (
    <div className="flex flex-col h-full bg-muted/30">
      <header className="flex-shrink-0 bg-background border-b p-2 px-4 flex justify-between items-center z-10">
        <h2 className="text-lg font-semibold">Certificate Designer</h2>
        <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={onClose}><X className="mr-2 h-4 w-4" />Cancel</Button>
            <Button onClick={onClose}><Save className="mr-2 h-4 w-4" />Save Template</Button>
        </div>
      </header>

      <div className="flex-grow flex gap-4 p-4 overflow-hidden">
        
        {/* Left Panel: Tools & Layers */}
        <aside className="w-60 flex-shrink-0 flex flex-col gap-4">
            <DesignerToolbar onAddElement={addElement} />
            <LayersPanel layers={layers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} onDeleteLayer={deleteLayer} />
        </aside>
        
        {/* Center Canvas */}
        <main className="flex-grow flex flex-col">
            <CanvasArea layers={layers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />
        </main>

        {/* Right Panel: Properties */}
        <aside className="w-72 flex-shrink-0">
            <PropertiesPanel selectedLayer={selectedLayer} />
        </aside>
      </div>
    </div>
  );
}

    