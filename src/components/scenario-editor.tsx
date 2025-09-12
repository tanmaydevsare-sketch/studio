
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  MousePointerClick,
  SlidersHorizontal,
  Variable,
  Puzzle,
  PlusCircle,
  BookCopy,
  CircleDot,
  Rows,
  Trash2,
  Code,
  ToggleRight,
  Square,
  ChevronsRight,
  Hand,
} from 'lucide-react';
import { Badge } from './ui/badge';

const tools = [
  { name: 'Button', icon: MousePointerClick },
  { name: 'Slider', icon: SlidersHorizontal },
  { name: 'Hotspot', icon: CircleDot },
  { name: 'Input Field', icon: Code },
  { name: 'Dial', icon: ToggleRight },
];

export function ScenarioEditor() {
  return (
    <div className="flex flex-col h-[75vh] w-full border rounded-lg bg-muted/20">
      <div className="flex-1 grid grid-cols-12 gap-2 p-2">
        {/* Slides/Pages Panel */}
        <div className="col-span-2 bg-background rounded-md p-2 flex flex-col">
          <h4 className="font-semibold text-sm mb-2 p-1">Slides</h4>
          <ScrollArea className="flex-1">
            <div className="space-y-2">
                <div className="border-2 border-primary rounded-md p-2 cursor-pointer">
                    <p className="text-xs font-medium truncate">1.1 Welcome Screen</p>
                </div>
                <div className="border rounded-md p-2 cursor-pointer hover:bg-accent">
                    <p className="text-xs font-medium truncate">1.2 First Choice</p>
                </div>
                 <div className="border rounded-md p-2 cursor-pointer hover:bg-accent">
                    <p className="text-xs font-medium truncate">1.3 Correct Path</p>
                </div>
            </div>
          </ScrollArea>
           <Button variant="outline" size="sm" className="mt-2"><PlusCircle className="mr-2 h-4 w-4"/> Add Slide</Button>
        </div>

        {/* Main Canvas */}
        <div className="col-span-7 bg-background rounded-md flex items-center justify-center relative shadow-inner">
           <div className="w-full h-full p-8">
                <div className="w-full h-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-center text-muted-foreground p-4">
                     <p className="font-semibold">Scenario Canvas</p>
                     <p className="text-xs">Drag tools from the right panel to build your interaction.</p>
                     <div className="mt-4 p-4 border bg-white rounded-md shadow-sm w-64 text-left text-black">
                        <h3 className="font-bold mb-2">Example Question</h3>
                        <p className="text-sm mb-4">Which action should you take?</p>
                        <Button size="sm" className="w-full mb-2">Option A</Button>
                        <Button size="sm" variant="outline" className="w-full">Option B</Button>
                     </div>
                </div>
           </div>
        </div>

        {/* Properties & Triggers Panel */}
        <div className="col-span-3 bg-background rounded-md p-2 flex flex-col">
          <Tabs defaultValue="tools" className="flex flex-col flex-1">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="tools">Tools</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
            </TabsList>
            <TabsContent value="tools" className="flex-1 overflow-auto mt-2">
                 <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground px-1">INTERACTIVE ELEMENTS</p>
                    <div className="grid grid-cols-2 gap-2">
                        {tools.map(tool => {
                            const Icon = tool.icon;
                            return (
                                <div key={tool.name} className="flex flex-col items-center justify-center p-2 border rounded-md cursor-grab hover:bg-accent">
                                    <Icon className="h-6 w-6 mb-1"/>
                                    <p className="text-xs text-center">{tool.name}</p>
                                </div>
                            )
                        })}
                    </div>
                 </div>
                 <Separator className="my-4" />
                 <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground px-1">LOGIC & VARIABLES</p>
                     <Button variant="outline" className="w-full justify-start text-left h-auto py-2">
                         <ChevronsRight className="mr-2 h-5 w-5 text-blue-500"/>
                         <div>
                            <p className="font-semibold text-sm">Triggers</p>
                            <p className="text-xs text-muted-foreground">Perform actions when events occur.</p>
                         </div>
                     </Button>
                     <Button variant="outline" className="w-full justify-start text-left h-auto py-2">
                         <Variable className="mr-2 h-5 w-5 text-green-500"/>
                         <div>
                            <p className="font-semibold text-sm">Variables</p>
                            <p className="text-xs text-muted-foreground">Store and track data.</p>
                         </div>
                     </Button>
                 </div>
            </TabsContent>
            <TabsContent value="properties" className="flex-1 overflow-auto mt-2 p-1">
                <p className="text-sm text-muted-foreground text-center">Select an element on the canvas to see its properties.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
