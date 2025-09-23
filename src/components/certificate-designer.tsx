
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { PlusCircle } from 'lucide-react';

const savedTemplates = [
  { id: 'template-1', name: 'Modern Completion', imageUrl: 'https://picsum.photos/seed/cert1/600/400', imageHint: 'certificate modern' },
  { id: 'template-2', name: 'Classic Achievement', imageUrl: 'https://picsum.photos/seed/cert2/600/400', imageHint: 'certificate classic' },
  { id: 'template-3', name: 'Minimalist Recognition', imageUrl: 'https://picsum.photos/seed/cert3/600/400', imageHint: 'certificate minimal' },
];

function CanvaPlaceholder() {
    return (
        <div className="w-full h-full bg-gray-200 dark:bg-gray-800 flex flex-col items-center justify-center p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Embedded Design Tool</h3>
            <p className="text-muted-foreground text-center mb-6">
                This is a placeholder for an integrated design tool like Canva.
                <br />
                In a real application, you would be able to create and edit your certificate design here.
            </p>
            <div className="w-full max-w-md p-6 bg-background rounded-lg border">
                <div className="h-32 bg-primary/10 rounded-md flex items-center justify-center text-primary font-bold text-lg">
                    [ Your Certificate Design ]
                </div>
                <div className="mt-4 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
            </div>
        </div>
    )
}

export function CertificateDesigner() {
  const [isNewTemplateOpen, setNewTemplateOpen] = useState(false);

  return (
    <div className="flex flex-col h-full">
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold font-heading">Certificate Designer</DialogTitle>
        <DialogDescription>
          Manage your existing certificate templates or create a new one.
        </DialogDescription>
      </DialogHeader>
      <div className="flex-grow py-4 overflow-y-auto">
        <div className="flex justify-end mb-4">
            <Button onClick={() => setNewTemplateOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Template
            </Button>
        </div>
        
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
      
      <Dialog open={isNewTemplateOpen} onOpenChange={setNewTemplateOpen}>
          <DialogContent className="max-w-5xl h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Create New Template</DialogTitle>
                    <DialogDescription>
                        Use the embedded editor to design your certificate.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-grow my-4">
                   <CanvaPlaceholder />
                </div>
                <div className="flex-shrink-0 flex justify-end gap-2">
                    <Button variant="secondary" onClick={() => setNewTemplateOpen(false)}>Cancel</Button>
                    <Button onClick={() => setNewTemplateOpen(false)}>Save Template</Button>
                </div>
          </DialogContent>
      </Dialog>
    </div>
  );
}
