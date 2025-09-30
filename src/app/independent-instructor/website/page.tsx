
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Globe, Save, Upload, Link as LinkIcon, Twitter, Linkedin, Youtube, Paintbrush, PlusCircle, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TemplateModern } from '@/components/website-templates/template-modern';
import { TemplateClassic } from '@/components/website-templates/template-classic';
import { TemplateMinimalist } from '@/components/website-templates/template-minimalist';
import { cn } from '@/lib/utils';
import { courses } from '@/lib/data';
import type { InstructorWebsiteData } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type TemplateName = 'modern' | 'classic' | 'minimalist';

const templates: { name: TemplateName, label: string, previewUrl: string }[] = [
    { name: 'modern', label: 'Modern', previewUrl: 'https://picsum.photos/seed/tpl-modern/200/120' },
    { name: 'classic', label: 'Classic', previewUrl: 'https://picsum.photos/seed/tpl-classic/200/120' },
    { name: 'minimalist', label: 'Minimalist', previewUrl: 'https://picsum.photos/seed/tpl-minimal/200/120' },
];

const initialData: InstructorWebsiteData = {
    instructorName: "Jane Doe",
    profileImageUrl: "https://picsum.photos/seed/user-avatar/100/100",
    tagline: "Software Engineer & Educator",
    heroHeadline: "Learn from an Industry Expert",
    heroSubheadline: "Hi, I'm Jane. I help aspiring developers master modern web technologies through engaging, project-based courses.",
    aboutMe: "With over 10 years of experience in the software industry, I've worked with startups and large corporations to build scalable, user-friendly web applications. My passion is breaking down complex topics into easy-to-understand concepts.",
    courses: courses.filter(course => course.instructor === 'Jane Doe' || course.instructor === 'John Smith'),
    socials: {
        twitter: "https://twitter.com/your-profile",
        linkedin: "https://linkedin.com/in/your-profile",
        youtube: "https://youtube.com/your-channel",
    },
    testimonials: [
        { id: 't1', studentName: 'Alex Johnson', quote: 'This was the best course I have ever taken. Jane is a fantastic instructor!' },
        { id: 't2', studentName: 'Maria Garcia', quote: 'I finally understand JavaScript thanks to this course. Highly recommended.' },
    ],
};

export default function MyWebsitePage() {
    const { toast } = useToast();
    const [websiteData, setWebsiteData] = useState<InstructorWebsiteData>(initialData);
    const [selectedTemplate, setSelectedTemplate] = useState<TemplateName>('modern');

    const handleDataChange = <K extends keyof InstructorWebsiteData>(field: K, value: InstructorWebsiteData[K]) => {
        setWebsiteData(prev => ({...prev, [field]: value}));
    };

    const handleSocialChange = (platform: keyof InstructorWebsiteData['socials'], value: string) => {
        setWebsiteData(prev => ({
            ...prev,
            socials: {
                ...prev.socials,
                [platform]: value
            }
        }));
    };

    const handleTestimonialChange = (id: string, field: 'studentName' | 'quote', value: string) => {
        const newTestimonials = websiteData.testimonials.map(t => 
            t.id === id ? {...t, [field]: value} : t
        );
        handleDataChange('testimonials', newTestimonials);
    };

    const addTestimonial = () => {
        const newTestimonial = { id: `t${Date.now()}`, studentName: 'New Student', quote: 'A great course!' };
        handleDataChange('testimonials', [...websiteData.testimonials, newTestimonial]);
    };

    const deleteTestimonial = (id: string) => {
        handleDataChange('testimonials', websiteData.testimonials.filter(t => t.id !== id));
    };
    
    const handleSaveChanges = () => {
        toast({
            title: "Website Updated!",
            description: "Your changes have been saved and are now live.",
        });
    }

    const renderSelectedTemplate = () => {
        switch (selectedTemplate) {
            case 'modern':
                return <TemplateModern data={websiteData} />;
            case 'classic':
                return <TemplateClassic data={websiteData} />;
            case 'minimalist':
                return <TemplateMinimalist data={websiteData} />;
            default:
                return <TemplateModern data={websiteData} />;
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
            <div className="lg:col-span-1">
                 <ScrollArea className="h-full max-h-[85vh] pr-4 -mr-4">
                    <Accordion type="multiple" defaultValue={['template', 'hero', 'about']} className="w-full space-y-4">
                        <Card>
                             <AccordionItem value="template" className="border-b-0">
                                <AccordionTrigger className="p-4">
                                    <CardTitle className="flex items-center gap-2"><Paintbrush className="h-5 w-5" /> Select Template</CardTitle>
                                </AccordionTrigger>
                                <AccordionContent className="p-4 pt-0">
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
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
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Card>
                         <Card>
                            <AccordionItem value="hero" className="border-b-0">
                                <AccordionTrigger className="p-4"><CardTitle>Hero Section</CardTitle></AccordionTrigger>
                                <AccordionContent className="p-4 pt-0 space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="heroHeadline">Headline</Label>
                                        <Input id="heroHeadline" value={websiteData.heroHeadline} onChange={e => handleDataChange('heroHeadline', e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="heroSubheadline">Subheadline</Label>
                                        <Textarea id="heroSubheadline" value={websiteData.heroSubheadline} onChange={e => handleDataChange('heroSubheadline', e.target.value)} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Card>
                         <Card>
                            <AccordionItem value="about" className="border-b-0">
                                <AccordionTrigger className="p-4"><CardTitle>About Me</CardTitle></AccordionTrigger>
                                <AccordionContent className="p-4 pt-0 space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="aboutMe">Your Bio</Label>
                                        <Textarea id="aboutMe" value={websiteData.aboutMe} onChange={e => handleDataChange('aboutMe', e.target.value)} className="min-h-[150px]" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Your Photo</Label>
                                        <div className="flex items-center gap-4">
                                            <Image src={websiteData.profileImageUrl} alt={websiteData.instructorName} width={64} height={64} className="rounded-full" />
                                            <Button variant="outline" size="sm"><Upload className="mr-2 h-4 w-4" /> Change Photo</Button>
                                        </div>
                                    </div>
                                </AccordionContent>
                             </AccordionItem>
                        </Card>

                        <Card>
                            <AccordionItem value="testimonials" className="border-b-0">
                                <AccordionTrigger className="p-4"><CardTitle>Testimonials</CardTitle></AccordionTrigger>
                                <AccordionContent className="p-4 pt-0 space-y-4">
                                    {websiteData.testimonials.map((t, index) => (
                                        <div key={t.id} className="p-3 border rounded-md space-y-2 relative">
                                            <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => deleteTestimonial(t.id)}><Trash2 className="h-4 w-4" /></Button>
                                            <div className="space-y-1">
                                                <Label htmlFor={`t-quote-${index}`} className="text-xs">Quote</Label>
                                                <Textarea id={`t-quote-${index}`} value={t.quote} onChange={(e) => handleTestimonialChange(t.id, 'quote', e.target.value)} />
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor={`t-name-${index}`} className="text-xs">Student Name</Label>
                                                <Input id={`t-name-${index}`} value={t.studentName} onChange={(e) => handleTestimonialChange(t.id, 'studentName', e.target.value)} />
                                            </div>
                                        </div>
                                    ))}
                                    <Button variant="outline" className="w-full" onClick={addTestimonial}><PlusCircle className="mr-2 h-4 w-4" />Add Testimonial</Button>
                                </AccordionContent>
                            </AccordionItem>
                        </Card>

                         <Card>
                            <AccordionItem value="socials" className="border-b-0">
                                <AccordionTrigger className="p-4"><CardTitle>Social Links</CardTitle></AccordionTrigger>
                                <AccordionContent className="p-4 pt-0 space-y-4">
                                    <div className="flex items-center gap-2">
                                        <Twitter className="h-5 w-5 text-muted-foreground" />
                                        <Input placeholder="https://twitter.com/your-profile" value={websiteData.socials.twitter} onChange={e => handleSocialChange('twitter', e.target.value)} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Linkedin className="h-5 w-5 text-muted-foreground" />
                                        <Input placeholder="https://linkedin.com/in/your-profile" value={websiteData.socials.linkedin} onChange={e => handleSocialChange('linkedin', e.target.value)} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Youtube className="h-5 w-5 text-muted-foreground" />
                                        <Input placeholder="https://youtube.com/your-channel" value={websiteData.socials.youtube} onChange={e => handleSocialChange('youtube', e.target.value)} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Card>
                    </Accordion>
                     <Button size="lg" className="w-full mt-4" onClick={handleSaveChanges}>
                        <Save className="mr-2 h-4 w-4" /> Save All Changes
                    </Button>
                </ScrollArea>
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
