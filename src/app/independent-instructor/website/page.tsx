
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Globe, Save, Upload, Link as LinkIcon, Twitter, Linkedin, Youtube, Paintbrush } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Separator } from '@/components/ui/separator';
import { courses as allCourses } from '@/lib/data';
import { CourseCard } from '@/components/course-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TemplateModern } from '@/components/website-templates/template-modern';
import { TemplateClassic } from '@/components/website-templates/template-classic';
import { TemplateMinimalist } from '@/components/website-templates/template-minimalist';
import { cn } from '@/lib/utils';

type TemplateName = 'modern' | 'classic' | 'minimalist';

const templates: { name: TemplateName, label: string, previewUrl: string }[] = [
    { name: 'modern', label: 'Modern', previewUrl: 'https://picsum.photos/seed/tpl-modern/200/120' },
    { name: 'classic', label: 'Classic', previewUrl: 'https://picsum.photos/seed/tpl-classic/200/120' },
    { name: 'minimalist', label: 'Minimalist', previewUrl: 'https://picsum.photos/seed/tpl-minimal/200/120' },
];

export default function MyWebsitePage() {
    const { toast } = useToast();
    const [heroHeadline, setHeroHeadline] = useState("Learn from an Industry Expert");
    const [heroSubheadline, setHeroSubheadline] = useState("Hi, I'm Jane Doe. I help aspiring developers master modern web technologies through engaging, project-based courses.");
    const [aboutMe, setAboutMe] = useState("With over 10 years of experience in the software industry, I've worked with startups and large corporations to build scalable, user-friendly web applications. My passion is breaking down complex topics into easy-to-understand concepts.");
    const [selectedTemplate, setSelectedTemplate] = useState<TemplateName>('modern');
    
    // In a real app, this would come from the logged-in user's data.
    const instructorName = "Jane Doe"; 
    const instructorCourses = allCourses.filter(course => course.instructor === instructorName || course.instructor === 'John Smith');

    const handleSaveChanges = () => {
        toast({
            title: "Website Updated!",
            description: "Your changes have been saved and are now live.",
        });
    }

    const templateProps = {
        instructorName,
        heroHeadline,
        heroSubheadline,
        aboutMe,
        instructorCourses,
    };

    const renderSelectedTemplate = () => {
        switch (selectedTemplate) {
            case 'modern':
                return <TemplateModern {...templateProps} />;
            case 'classic':
                return <TemplateClassic {...templateProps} />;
            case 'minimalist':
                return <TemplateMinimalist {...templateProps} />;
            default:
                return <TemplateModern {...templateProps} />;
        }
    };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Website Editor</h2>
        <p className="mt-2 text-muted-foreground">
          Customize your public-facing creator website. This is your shareable profile that highlights you as an educator.
        </p>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Paintbrush className="h-5 w-5" /> Select a Template</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
                        {templates.map(template => (
                             <div 
                                key={template.name}
                                className={cn(
                                    "border-2 rounded-lg overflow-hidden cursor-pointer hover:border-primary transition-colors",
                                    selectedTemplate === template.name ? 'border-primary' : 'border-transparent'
                                )}
                                onClick={() => setSelectedTemplate(template.name)}
                            >
                                <Image src={template.previewUrl} alt={`${template.label} Template`} width={200} height={120} className="w-full object-cover" />
                                <p className="text-center text-xs p-1 bg-muted/50">{template.label}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Hero Section</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="heroHeadline">Headline</Label>
                            <Input id="heroHeadline" value={heroHeadline} onChange={e => setHeroHeadline(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="heroSubheadline">Subheadline</Label>
                            <Textarea id="heroSubheadline" value={heroSubheadline} onChange={e => setHeroSubheadline(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>About Me</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <Label htmlFor="aboutMe">Your Bio</Label>
                            <Textarea id="aboutMe" value={aboutMe} onChange={e => setAboutMe(e.target.value)} className="min-h-[150px]" />
                        </div>
                        <div className="space-y-2">
                            <Label>Your Photo</Label>
                            <div className="flex items-center gap-4">
                                <Image src="https://picsum.photos/seed/user-avatar/100/100" alt={instructorName} width={64} height={64} className="rounded-full" />
                                <Button variant="outline" size="sm"><Upload className="mr-2 h-4 w-4" /> Change Photo</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Social Links</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Twitter className="h-5 w-5 text-muted-foreground" />
                            <Input placeholder="https://twitter.com/your-profile" />
                        </div>
                        <div className="flex items-center gap-2">
                            <Linkedin className="h-5 w-5 text-muted-foreground" />
                            <Input placeholder="https://linkedin.com/in/your-profile" />
                        </div>
                         <div className="flex items-center gap-2">
                            <Youtube className="h-5 w-5 text-muted-foreground" />
                            <Input placeholder="https://youtube.com/your-channel" />
                        </div>
                    </CardContent>
                </Card>
                 <Button size="lg" className="w-full" onClick={handleSaveChanges}>
                    <Save className="mr-2 h-4 w-4" /> Save All Changes
                </Button>
            </div>
            <div className="lg:col-span-2">
                <Card className="sticky top-4">
                    <CardHeader className="flex-row justify-between items-center">
                        <div>
                            <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5" /> Live Preview</CardTitle>
                            <CardDescription>This is how visitors will see your site.</CardDescription>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                                <LinkIcon className="mr-2 h-4 w-4" /> View Live Site
                            </a>
                        </Button>
                    </CardHeader>
                    <CardContent className="border-t p-0">
                        <ScrollArea className="w-full h-[80vh]">
                           {renderSelectedTemplate()}
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
       </div>
    </div>
  );
}
