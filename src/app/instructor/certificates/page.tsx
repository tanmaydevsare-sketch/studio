

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Verified, PlusCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CertificateDesigner, SavedTemplatesGallery } from '@/components/certificate-designer';
import type { SavedCertificateTemplate } from '@/lib/types';


export default function CertificatesPage() {
  const [designerOpen, setDesignerOpen] = React.useState(false);
  const [designerContent, setDesignerContent] = React.useState<'gallery' | 'designer'>('designer');
  const [selectedTemplate, setSelectedTemplate] = React.useState<SavedCertificateTemplate | null>(null);

  const handleCreateNew = () => {
    setSelectedTemplate(null);
    setDesignerContent('designer');
    setDesignerOpen(true);
  }
  
  const handleOpenGallery = () => {
      setSelectedTemplate(null);
      setDesignerContent('gallery');
      setDesignerOpen(true);
  }

  const handleSelectTemplate = (template: SavedCertificateTemplate) => {
    setSelectedTemplate(template);
    setDesignerContent('designer');
    // The dialog is already open, we just change its content
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Certificate Management</h2>
          <p className="mt-2 text-muted-foreground">
            Design and manage certificates for your courses.
          </p>
        </div>
      </div>

       <Card>
          <CardHeader className="flex flex-row justify-between items-start">
            <div>
              <CardTitle>Certificate Templates</CardTitle>
              <CardDescription>
                Manage your existing certificate templates or create a new one.
              </CardDescription>
            </div>
            <div className="flex gap-2">
                <Button variant="secondary" onClick={handleOpenGallery}>Use a Template</Button>
                <Button onClick={handleCreateNew}><PlusCircle className="mr-2 h-4 w-4" />Create New</Button>
            </div>
          </CardHeader>
          <CardContent>
             <div className="text-center py-20 border-dashed border-2 rounded-lg">
                 <Verified className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground mt-4">You don't have any templates yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Use the buttons above to create or select a template.</p>
            </div>
          </CardContent>
        </Card>
      
      <Dialog open={designerOpen} onOpenChange={setDesignerOpen}>
        <DialogContent className="max-w-7xl h-[90vh] flex flex-col p-0 gap-0">
          <DialogHeader className="p-4 border-b">
            <DialogTitle>
                {designerContent === 'gallery' ? 'Select a Template' : 'Certificate Designer'}
            </DialogTitle>
             <DialogDescription>
                {designerContent === 'gallery' ? 'Choose a pre-made template to get started quickly.' : 'Design your certificate. Your changes are saved automatically.'}
            </DialogDescription>
          </DialogHeader>

          <div className="flex-grow min-h-0">
            {designerContent === 'gallery' ? (
                <SavedTemplatesGallery 
                    onSelectTemplate={handleSelectTemplate} 
                    onBack={() => setDesignerContent('designer')}
                />
            ) : (
                <CertificateDesigner 
                    key={selectedTemplate?.id || 'new'}
                    template={selectedTemplate}
                    onClose={() => setDesignerOpen(false)} 
                />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
