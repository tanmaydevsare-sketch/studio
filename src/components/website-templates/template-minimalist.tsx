
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/course-card';
import { Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import type { InstructorWebsiteData } from '@/lib/types';
import Link from 'next/link';

interface TemplateProps {
    data: InstructorWebsiteData;
}

export function TemplateMinimalist({ data }: TemplateProps) {
    const { 
        instructorName, tagline, heroHeadline, heroSubheadline, aboutMe, courses, 
        profileImageUrl, socials, testimonials, featuredOn, featuredContent, 
        contactEmail, resumeUrl, logoUrl 
    } = data;
    
    return (
        <div className="bg-white text-gray-800 dark:bg-neutral-950 dark:text-gray-200 font-sans">
             {/* Header */}
             <header className="py-4 px-6 border-b">
                <div className="container mx-auto flex justify-between items-center">
                     <div className="flex items-center gap-3">
                        {logoUrl && <Image src={logoUrl} alt={`${instructorName} Logo`} width={120} height={30} className="object-contain" />}
                         {!logoUrl && <h1 className="text-xl font-bold">{instructorName}</h1>}
                    </div>
                    <nav className="flex items-center gap-2">
                        {resumeUrl && <Button asChild variant="ghost" size="sm"><Link href={resumeUrl} target="_blank">Resume</Link></Button>}
                        {contactEmail && <Button asChild size="sm"><Link href={`mailto:${contactEmail}`}>Contact</Link></Button>}
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-28 px-4">
                <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-5xl font-bold leading-tight tracking-tighter">{heroHeadline}</h2>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">{heroSubheadline}</p>
                        <Button size="lg" variant="link" className="mt-6 p-0 text-base">
                            See my courses <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                    <div className="flex justify-center">
                         <Image src={profileImageUrl} alt={instructorName} width={300} height={300} className="rounded-full aspect-square object-cover" />
                    </div>
                </div>
            </section>

            {/* About Me Section */}
            <section className="py-28 px-4 bg-gray-50 dark:bg-neutral-900 border-y">
                <div className="container mx-auto max-w-3xl text-center">
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">About Me</h3>
                    <p className="mt-8 text-xl lg:text-2xl leading-relaxed whitespace-pre-wrap">{aboutMe}</p>
                </div>
            </section>

            {/* Testimonials */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-28 px-4">
                    <div className="container mx-auto max-w-3xl text-center">
                         <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-12">What Students Say</h3>
                        <div className="space-y-12">
                            {testimonials.map(t => (
                                <blockquote key={t.id}>
                                    <p className="text-2xl font-medium">"{t.quote}"</p>
                                    <footer className="mt-6 text-gray-500 dark:text-gray-400">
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
            <section className="py-28 px-4 bg-gray-50 dark:bg-neutral-900 border-y">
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
                 <section className="py-28 px-4">
                    <div className="container mx-auto">
                        <h3 className="text-3xl font-bold text-center mb-12">Featured Content</h3>
                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                            {featuredContent.map(item => (
                                <Link key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
                                    <div className="rounded-lg overflow-hidden">
                                        {item.imageUrl && (
                                            <div className="relative aspect-video">
                                                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" data-ai-hint={item.imageHint || 'abstract'} />
                                            </div>
                                        )}
                                        <div className="pt-4">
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
            <footer className="py-12 border-t text-gray-500 dark:text-gray-500">
                <div className="container mx-auto flex justify-between items-center">
                    <p className="text-sm">&copy; {new Date().getFullYear()} {instructorName}</p>
                    <div className="flex gap-2">
                        {socials.twitter && <Button asChild variant="ghost" size="icon"><a href={socials.twitter} target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5" /></a></Button>}
                        {socials.linkedin && <Button asChild variant="ghost" size="icon"><a href={socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a></Button>}
                        {socials.youtube && <Button asChild variant="ghost" size="icon"><a href={socials.youtube} target="_blank" rel="noopener noreferrer"><Youtube className="h-5 w-5" /></a></Button>}
                    </div>
                </div>
            </footer>
        </div>
    );
}
