
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CourseCard } from '@/components/course-card';
import { Twitter, Linkedin, Youtube } from 'lucide-react';
import type { InstructorWebsiteData } from '@/lib/types';
import Link from 'next/link';

interface TemplateProps {
    data: InstructorWebsiteData;
}

export function TemplateClassic({ data }: TemplateProps) {
    const { 
        instructorName, tagline, heroHeadline, heroSubheadline, aboutMe, courses, 
        profileImageUrl, socials, testimonials, featuredOn, featuredContent, 
        contactEmail, resumeUrl, logoUrl 
    } = data;

    return (
        <div className="bg-background text-foreground font-serif">
             {/* Header */}
            <header className="py-4 px-6 border-b">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        {logoUrl && <Image src={logoUrl} alt={`${instructorName} Logo`} width={120} height={30} className="object-contain" />}
                         {!logoUrl && <h1 className="text-xl font-bold">{instructorName}</h1>}
                    </div>
                    <nav className="flex items-center gap-4">
                         {contactEmail && <Button asChild><Link href={`mailto:${contactEmail}`}>Contact Me</Link></Button>}
                         {resumeUrl && <Button asChild variant="outline"><Link href={resumeUrl} target="_blank">Download Resume</Link></Button>}
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="text-center py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold tracking-tight">{heroHeadline}</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">{heroSubheadline}</p>
                    <Button size="lg" className="mt-8 rounded-full">Explore My Courses</Button>
                </div>
            </section>

            {/* About Me Section */}
            <section className="py-24 px-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                    <Image src={profileImageUrl} alt={instructorName} width={150} height={150} className="rounded-full aspect-square object-cover mb-6" />
                    <h3 className="text-3xl font-bold">About Me</h3>
                    <Separator className="my-6 w-24 mx-auto" />
                    <p className="text-muted-foreground max-w-3xl whitespace-pre-wrap">{aboutMe}</p>
                    <div className="flex gap-4 mt-8">
                        {socials.twitter && <Button asChild variant="outline" size="icon" className="rounded-full"><a href={socials.twitter} target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5" /></a></Button>}
                        {socials.linkedin && <Button asChild variant="outline" size="icon" className="rounded-full"><a href={socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a></Button>}
                        {socials.youtube && <Button asChild variant="outline" size="icon" className="rounded-full"><a href={socials.youtube} target="_blank" rel="noopener noreferrer"><Youtube className="h-5 w-5" /></a></Button>}
                    </div>
                </div>
            </section>

             {/* Testimonials */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-24 px-4">
                     <div className="container mx-auto">
                        <h3 className="text-3xl font-bold text-center mb-12">What My Students Say</h3>
                        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                            {testimonials.map(t => (
                                <blockquote key={t.id} className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-lg border">
                                    <p className="text-muted-foreground">"{t.quote}"</p>
                                    <footer className="mt-4 text-sm font-semibold">
                                        &mdash; {t.studentName}
                                    </footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>
            )}

             {/* As Seen On */}
            {featuredOn && featuredOn.length > 0 && (
                 <section className="py-16 px-4">
                    <div className="container mx-auto text-center">
                        <h4 className="text-sm font-semibold tracking-widest text-muted-foreground uppercase mb-8">As Seen On</h4>
                        <div className="flex justify-center items-center gap-8 flex-wrap">
                            {featuredOn.map(f => (
                                <Link key={f.id} href={f.url} target="_blank" rel="noopener noreferrer">
                                     {f.imageUrl && <Image src={f.imageUrl} alt={f.title} width={150} height={40} className="object-contain contrast-0 brightness-200" />}
                                </Link>
                            ))}
                        </div>
                    </div>
                 </section>
            )}
            
            {/* My Courses Section */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50 border-t">
                <div className="container mx-auto">
                    <h3 className="text-3xl font-bold text-center mb-12">My Courses</h3>
                    {courses.length > 0 ? (
                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {courses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground">This instructor hasn't published any courses yet.</p>
                    )}
                </div>
            </section>

             {/* Featured Content Section */}
            {featuredContent && featuredContent.length > 0 && (
                 <section className="py-24 px-4">
                    <div className="container mx-auto">
                        <h3 className="text-3xl font-bold text-center mb-12">Featured Content</h3>
                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                            {featuredContent.map(item => (
                                <Link key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
                                    <div className="border rounded-lg overflow-hidden">
                                        {item.imageUrl && (
                                            <div className="relative aspect-video">
                                                <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={item.imageHint || 'abstract'} />
                                            </div>
                                        )}
                                        <div className="p-4">
                                            <h4 className="font-semibold text-lg group-hover:text-primary">{item.title}</h4>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Footer */}
            <footer className="py-8 text-center text-muted-foreground text-sm border-t">
                 <p>&copy; {new Date().getFullYear()} {instructorName}. All rights reserved.</p>
            </footer>
        </div>
    );
}
