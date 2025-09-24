
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Save, X, Pilcrow, ImageIcon, Square, Circle, Star, Undo, Redo, GripVertical, ChevronsUpDown, AlignCenter, AlignLeft, AlignRight, Italic, Bold, Underline, ZoomIn, ZoomOut, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SavedCertificateTemplate } from '@/lib/types';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { produce } from 'immer';

// Mock Data & Types
export const savedTemplates: SavedCertificateTemplate[] = [
  { id: 'template-1', name: 'Modern Completion', imageUrl: 'https://picsum.photos/seed/cert1/600/400', imageHint: 'certificate modern' },
  { id: 'template-2', name: 'Classic Achievement', imageUrl: 'https://picsum.photos/seed/cert2/600/400', imageHint: 'certificate classic' },
  { id: 'template-3', name: 'Minimalist Recognition', imageUrl: 'https://picsum.photos/seed/cert3/600/400', imageHint: 'certificate minimal' },
];

const initialLayers = [
    { id: 'layer-1', type: 'text', name: 'Student Name', content: '[Student Name]', x: 250, y: 350, width: 600, height: 80, rotation: 0, zIndex: 2, opacity: 100, font: 'serif', fontSize: 48, color: '#000000', bold: true, italic: false, underline: false, align: 'center' },
    { id: 'layer-2', type: 'text', name: 'Course Name', content: '[Course Name]', x: 300, y: 500, width: 500, height: 50, rotation: 0, zIndex: 1, opacity: 100, font: 'sans-serif', fontSize: 24, color: '#333333', bold: false, italic: false, underline: false, align: 'center' },
    { id: 'layer-3', type: 'square', name: 'Background Shape', x: 50, y: 50, width: 1000, height: 1500, rotation: 15, zIndex: 0, opacity: 10, fillColor: '#e0e0e0', strokeColor: '#000000', strokeWidth: 0, strokeStyle: 'solid', cornerRadius: 0 },
];

// Components

export function SavedTemplatesGallery({ onSelectTemplate }: { onSelectTemplate: (template: SavedCertificateTemplate) => void; }) {
    return (
        <ScrollArea className="h-full">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {savedTemplates.map(template => (
                     <div key={template.id} className="group cursor-pointer hover:shadow-lg transition-shadow rounded-lg overflow-hidden border" onClick={() => onSelectTemplate(template)}>
                        <div className="relative aspect-video">
                        <Image
                            src={template.imageUrl}
                            alt={template.name}
                            fill
                            className="object-cover"
                            data-ai-hint={template.imageHint}
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button>Use Template</Button>
                        </div>
                        </div>
                        <div className="p-3">
                        <h3 className="font-semibold text-sm">{template.name}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {savedTemplates.length === 0 && (
                <div className="text-center py-20 border-dashed border-2 rounded-lg m-6">
                    <p className="text-muted-foreground">No templates saved yet.</p>
                </div>
            )}
        </ScrollArea>
    );
}

const LeftToolbar = ({ onAddElement }: { onAddElement: (type: string) => void }) => (
    <div className="bg-muted/30 border-r flex flex-col h-full">
        <ScrollArea className="flex-grow p-3">
            <div className="space-y-3">
                <Card>
                    <CardHeader className="p-3">
                        <CardTitle className="text-sm">Add Elements</CardTitle>
                    </CardHeader>
                    <CardContent className="p-3 space-y-2">
                        <Button variant="outline" className="w-full justify-start" onClick={() => onAddElement('text')}><Pilcrow className="mr-2 h-4 w-4" /> Text</Button>
                        <Button variant="outline" className="w-full justify-start" onClick={() => onAddElement('image')}><ImageIcon className="mr-2 h-4 w-4" /> Image</Button>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full justify-start"><Square className="mr-2 h-4 w-4" /> Shape <ChevronsUpDown className="ml-auto h-3 w-3" /></Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48 p-1">
                                <Button variant="ghost" className="w-full justify-start" onClick={() => onAddElement('square')}><Square className="mr-2 h-4 w-4" /> Rectangle</Button>
                                <Button variant="ghost" className="w-full justify-start" onClick={() => onAddElement('circle')}><Circle className="mr-2 h-4 w-4" /> Circle</Button>
                                <Button variant="ghost" className="w-full justify-start" onClick={() => onAddElement('star')}><Star className="mr-2 h-4 w-4" /> Star</Button>
                            </PopoverContent>
                        </Popover>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader className="p-3">
                        <CardTitle className="text-sm">Canvas</CardTitle>
                    </CardHeader>
                    <CardContent className="p-3 space-y-3">
                        <div className="space-y-1">
                            <Label className="text-xs">Background</Label>
                            <Input type="color" defaultValue="#FFFFFF" className="p-1 h-8" />
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs">Size (mm)</Label>
                            <div className="flex items-center gap-2">
                                <Input type="number" defaultValue="297" className="h-8" aria-label="Width" />
                                <X className="h-3 w-3 text-muted-foreground" />
                                <Input type="number" defaultValue="210" className="h-8" aria-label="Height" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="p-3">
                        <CardTitle className="text-sm">Guides</CardTitle>
                    </CardHeader>
                     <CardContent className="p-3 space-y-3">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="margin-guide" className="text-sm">Margins</Label>
                            <Switch id="margin-guide" />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="bleed-guide" className="text-sm">Print Bleed</Label>
                            <Switch id="bleed-guide" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </ScrollArea>
    </div>
);

const CenterCanvas = ({ layers, selectedLayer, onSelectLayer }: { layers: any[], selectedLayer: any | null, onSelectLayer: (layer: any | null) => void }) => (
    <div className="h-full w-full bg-muted flex flex-col items-center justify-center p-4 overflow-auto relative">
         <div className="absolute top-2 left-2 z-20 bg-background rounded-md shadow-md border p-1 flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8"><Undo className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><Redo className="h-4 w-4" /></Button>
            <Separator orientation="vertical" className="h-6 mx-1" />
            <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomOut className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomIn className="h-4 w-4" /></Button>
        </div>
        
        <div 
            className="bg-white shadow-lg relative flex-shrink-0"
            style={{ width: '297mm', height: '210mm', maxWidth: '100%', maxHeight: '100%', aspectRatio: '297/210' }}
            onClick={() => onSelectLayer(null)}
        >
            <div className="absolute inset-4 border border-dashed border-blue-300/50 pointer-events-none"></div>
            <div className="w-full h-full relative" style={{ transform: 'scale(0.3)', transformOrigin: 'top left' }}>
                {layers.map(layer => (
                    <div 
                        key={layer.id} 
                        className={cn(
                            "absolute border border-dashed border-transparent hover:border-blue-500 cursor-move",
                            selectedLayer?.id === layer.id && "border-blue-500 bg-blue-500/10"
                        )}
                        style={{
                            left: `${layer.x}px`,
                            top: `${layer.y}px`,
                            width: `${layer.width}px`,
                            height: `${layer.height}px`,
                            transform: `rotate(${layer.rotation}deg)`,
                            zIndex: layer.zIndex,
                            opacity: layer.opacity / 100
                        }}
                        onClick={(e) => { e.stopPropagation(); onSelectLayer(layer); }}
                    >
                         <div className="w-full h-full flex items-center justify-center p-2 box-border">
                            {layer.type === 'text' && <span className="truncate text-5xl" style={{fontFamily: layer.font, color: layer.color, fontWeight: layer.bold ? 'bold': 'normal', fontStyle: layer.italic ? 'italic' : 'normal', textDecoration: layer.underline ? 'underline' : 'none', textAlign: layer.align }}>{layer.content}</span>}
                            {layer.type === 'square' && <div className="w-full h-full" style={{backgroundColor: layer.fillColor}} />}
                            {layer.type === 'image' && <ImageIcon className="w-1/2 h-1/2 text-gray-400" />}
                            {layer.type === 'circle' && <div className="w-full h-full rounded-full" style={{backgroundColor: layer.fillColor}} />}
                            {layer.type === 'star' && <Star className="w-full h-full text-gray-300 fill-current" />}
                        </div>
                         <div className={cn("absolute -top-1 -left-1 h-3 w-3 rounded-full bg-white border border-blue-500 cursor-nwse-resize", selectedLayer?.id === layer.id ? "block" : "hidden")} />
                         <div className={cn("absolute -top-1 -right-1 h-3 w-3 rounded-full bg-white border border-blue-500 cursor-nesw-resize", selectedLayer?.id === layer.id ? "block" : "hidden")} />
                         <div className={cn("absolute -bottom-1 -left-1 h-3 w-3 rounded-full bg-white border border-blue-500 cursor-nesw-resize", selectedLayer?.id === layer.id ? "block" : "hidden")} />
                         <div className={cn("absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-white border border-blue-500 cursor-nwse-resize", selectedLayer?.id === layer.id ? "block" : "hidden")} />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const RightPropertiesPanel = ({ selectedLayer }: { selectedLayer: any | null }) => {
    
    if (!selectedLayer) {
        return (
             <div className="bg-muted/30 border-l flex flex-col h-full">
                <CardHeader className="p-3 border-b">
                    <CardTitle className="text-sm">Properties</CardTitle>
                </CardHeader>
                <div className="text-center text-sm text-muted-foreground h-full flex items-center justify-center p-8">
                    Select an element to see its properties.
                </div>
            </div>
        )
    }

    return (
        <div className="bg-muted/30 border-l flex flex-col h-full">
            <CardHeader className="p-3 border-b">
                <CardTitle className="text-sm capitalize">{selectedLayer.name} Properties</CardTitle>
            </CardHeader>
            <ScrollArea className="flex-grow">
                <div className="p-3 space-y-4">
                      {selectedLayer.type === 'text' && (
                          <Card>
                            <CardHeader className="p-3"><CardTitle className="text-sm">Text</CardTitle></CardHeader>
                            <CardContent className="p-3 space-y-3">
                                <div className="space-y-1">
                                    <Label className="text-xs">Content</Label>
                                    <Textarea defaultValue={selectedLayer.content} className="text-sm" />
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-xs">Font</Label>
                                    <Select defaultValue={selectedLayer.font}>
                                        <SelectTrigger className="h-8"><SelectValue/></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="serif">Serif</SelectItem>
                                            <SelectItem value="sans-serif">Sans-Serif</SelectItem>
                                            <SelectItem value="monospace">Monospace</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="space-y-1"><Label className="text-xs">Size</Label><Input className="h-8" type="number" defaultValue={selectedLayer.fontSize} /></div>
                                    <div className="space-y-1"><Label className="text-xs">Color</Label><Input className="h-8 p-1" type="color" defaultValue={selectedLayer.color}/></div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <ToggleGroup type="multiple" defaultValue={['bold']} className="gap-0">
                                        <ToggleGroupItem value="bold" className="p-2 h-8" aria-label="Bold"><Bold className="h-4 w-4" /></ToggleGroupItem>
                                        <ToggleGroupItem value="italic" className="p-2 h-8" aria-label="Italic"><Italic className="h-4 w-4" /></ToggleGroupItem>
                                        <ToggleGroupItem value="underline" className="p-2 h-8" aria-label="Underline"><Underline className="h-4 w-4" /></ToggleGroupItem>
                                    </ToggleGroup>
                                     <ToggleGroup type="single" defaultValue="center" className="gap-0">
                                        <ToggleGroupItem value="left" className="p-2 h-8" aria-label="Align Left"><AlignLeft className="h-4 w-4" /></ToggleGroupItem>
                                        <ToggleGroupItem value="center" className="p-2 h-8" aria-label="Align Center"><AlignCenter className="h-4 w-4" /></ToggleGroupItem>
                                        <ToggleGroupItem value="right" className="p-2 h-8" aria-label="Align Right"><AlignRight className="h-4 w-4" /></ToggleGroupItem>
                                    </ToggleGroup>
                                </div>
                            </CardContent>
                          </Card>
                      )}

                      {(selectedLayer.type === 'square' || selectedLayer.type === 'circle' || selectedLayer.type === 'star') && (
                          <Card>
                            <CardHeader className="p-3"><CardTitle className="text-sm">Appearance</CardTitle></CardHeader>
                            <CardContent className="p-3 space-y-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="space-y-1"><Label className="text-xs">Fill</Label><Input type="color" defaultValue={selectedLayer.fillColor} className="h-8 p-1"/></div>
                                    <div className="space-y-1"><Label className="text-xs">Stroke</Label><Input type="color" defaultValue={selectedLayer.strokeColor} className="h-8 p-1"/></div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="space-y-1"><Label className="text-xs">Stroke Width</Label><Input className="h-8" type="number" defaultValue={selectedLayer.strokeWidth} /></div>
                                    <div className="space-y-1"><Label className="text-xs">Corner Radius</Label><Input className="h-8" type="number" defaultValue={selectedLayer.cornerRadius} /></div>
                                </div>
                            </CardContent>
                          </Card>
                      )}
                      <Card>
                        <CardHeader className="p-3"><CardTitle className="text-sm">Transform</CardTitle></CardHeader>
                        <CardContent className="p-3 space-y-3">
                           <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1"><Label className="text-xs">Width</Label><Input className="h-8" type="number" defaultValue={selectedLayer.width} /></div>
                                <div className="space-y-1"><Label className="text-xs">Height</Label><Input className="h-8" type="number" defaultValue={selectedLayer.height} /></div>
                            </div>
                           <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1"><Label className="text-xs">Position X</Label><Input className="h-8" type="number" defaultValue={selectedLayer.x} /></div>
                                <div className="space-y-1"><Label className="text-xs">Position Y</Label><Input className="h-8" type="number" defaultValue={selectedLayer.y} /></div>
                            </div>
                           <div className="space-y-1">
                                <Label className="text-xs">Rotation</Label>
                                <Input className="h-8" type="number" defaultValue={selectedLayer.rotation} />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-xs">Opacity</Label>
                                <Slider defaultValue={[selectedLayer.opacity]} max={100} step={1} />
                            </div>
                        </CardContent>
                      </Card>
                </div>
            </ScrollArea>
        </div>
    );
};

const LayersPanel = ({layers}: {layers: any[]}) => {
    return (
        <Card className="flex-1 flex flex-col">
            <CardHeader className="p-3 border-b">
                <CardTitle className="text-sm flex items-center gap-2"><Layers className="h-4 w-4" /> Layers</CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-grow">
                <ScrollArea className="h-full">
                     <div className="space-y-1 p-2">
                        {layers.map(layer => (
                            <div key={layer.id} className="flex items-center gap-2 p-2 rounded-md text-sm hover:bg-muted">
                                <GripVertical className="h-4 w-4 text-muted-foreground" /> <span className="truncate">{layer.name}</span>
                            </div>
                        ))}
                     </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}


export function CertificateDesigner({ onClose, template }: { onClose: () => void, template?: SavedCertificateTemplate | null }) {
  const [layers, setLayers] = useState<any[]>(() => {
    if (template) {
      // In a real app, you would fetch template layers. For now, reset to initial.
      return initialLayers;
    }
    return initialLayers;
  });
  const [selectedLayer, setSelectedLayer] = useState<any | null>(layers[0] || null);

  useEffect(() => {
      // Here you would fetch the full layer data for a template.
      // For this mock, we'll just reset to initialLayers if a template is passed.
      if (template) {
          setLayers(initialLayers);
          setSelectedLayer(initialLayers[0] || null);
      }
  }, [template]);

  const addElement = (type: string) => {
      setLayers(produce((draft) => {
        const newLayer = {
            id: `${type}-${Date.now()}`,
            type,
            name: `New ${type}`,
            content: 'New Text',
            x: 100, y: 100,
            width: type === 'text' ? 400 : 150,
            height: type === 'text' ? 50 : 150,
            rotation: 0,
            zIndex: draft.length + 1,
            opacity: 100,
            font: 'sans-serif',
            fontSize: 24,
            color: '#000000',
            bold: false,
            italic: false,
            underline: false,
            align: 'left',
            fillColor: '#cccccc',
            strokeColor: '#000000',
            strokeWidth: 0,
            strokeStyle: 'solid',
            cornerRadius: 0,
        };
        draft.push(newLayer);
        setSelectedLayer(newLayer);
      }));
  }
  
  return (
    <div className="flex flex-col h-full bg-background text-foreground">
      <div className="flex-grow grid grid-cols-[240px_1fr_280px] overflow-hidden">
        <LeftToolbar onAddElement={addElement} />
        
        <CenterCanvas layers={layers} selectedLayer={selectedLayer} onSelectLayer={setSelectedLayer} />

        <div className="flex flex-col h-full overflow-hidden p-3 gap-3 bg-muted/30 border-l">
            <div className="flex-1 min-h-0">
                <RightPropertiesPanel selectedLayer={selectedLayer} />
            </div>
            <div className="min-h-0 flex flex-col">
                <LayersPanel layers={layers}/>
            </div>
        </div>
      </div>

      <div className="flex-shrink-0 border-t p-2 px-4 flex justify-between items-center z-10 bg-background">
        <div className="flex-1">
             <Input placeholder="Enter template name..." className="max-w-xs" defaultValue={template ? template.name : 'New Certificate Template'}/>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={onClose}><X className="mr-2 h-4 w-4" />Cancel</Button>
            <Button onClick={onClose}><Save className="mr-2 h-4 w-4" />Save & Close</Button>
        </div>
      </div>
    </div>
  );
}

    