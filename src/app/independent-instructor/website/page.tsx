
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Globe, Save, Upload, Link as LinkIcon, Twitter, Linkedin, Youtube } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Separator } from '@/components/ui/separator';
import { courses as allCourses } from '@/lib/data';
import { CourseCard } from '@/components/course-card';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MyWebsitePage() {
    const { toast } = useToast();
    const [heroHeadline, setHeroHeadline] = useState("Learn from an Industry Expert");
    const [heroSubheadline, setHeroSubheadline] = useState("Hi, I'm Jane Doe. I help aspiring developers master modern web technologies through engaging, project-based courses.");
    const [aboutMe, setAboutMe] = useState("With over 10 years of experience in the software industry, I've worked with startups and large corporations to build scalable, user-friendly web applications. My passion is breaking down complex topics into easy-to-understand concepts.");
    
    // In a real app, this would come from the logged-in user's data.
    const instructorName = "Jane Doe"; 
    const instructorCourses = allCourses.filter(course => course.instructor === instructorName || course.instructor === 'John Smith');

    const handleSaveChanges = () => {
        toast({
            title: "Website Updated!",
            description: "Your changes have been saved and are now live.",
        });
    }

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
                            {/* Hero Section Preview */}
                            <section className="text-center py-20 px-4 bg-secondary/50">
                                <h1 className="text-4xl font-bold font-heading">{heroHeadline}</h1>
                                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">{heroSubheadline}</p>
                                <Button size="lg" className="mt-6">View My Courses</Button>
                            </section>

                            {/* About Me Section Preview */}
                            <section className="py-20 px-4">
                                <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 items-center">
                                    <div className="md:col-span-1">
                                        <Image src="https://picsum.photos/seed/user-avatar/400/400" alt={instructorName} width={400} height={400} className="rounded-full aspect-square object-cover mx-auto max-w-[200px]" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <h2 className="text-3xl font-bold font-heading">About Me</h2>
                                        <Separator className="my-4" />
                                        <p className="text-muted-foreground whitespace-pre-wrap">{aboutMe}</p>
                                        <div className="flex gap-4 mt-6">
                                            <Button variant="ghost" size="icon"><Twitter className="h-5 w-5" /></Button>
                                            <Button variant="ghost" size="icon"><Linkedin className="h-5 w-5" /></Button>
                                            <Button variant="ghost" size="icon"><Youtube className="h-5 w-5" /></Button>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            
                            {/* My Courses Section Preview */}
                             <section className="py-20 px-4 bg-secondary/50">
                                <div className="container mx-auto">
                                    <h2 className="text-3xl font-bold font-heading text-center mb-12">My Courses</h2>
                                    {instructorCourses.length > 0 ? (
                                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {instructorCourses.map(course => (
                                                <CourseCard key={course.id} course={course} />
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-center text-muted-foreground">You haven't published any courses yet.</p>
                                    )}
                                </div>
                            </section>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
       </div>
    </div>
  );
}
