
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

export function TemplateModern({ data }: TemplateProps) {
    const { 
        instructorName, tagline, heroHeadline, heroSubheadline, aboutMe, courses, 
        profileImageUrl, socials, testimonials, featuredOn, featuredContent, 
        contactEmail, resumeUrl, logoUrl 
    } = data;

    return (
        <div className="bg-gray-900 text-white font-sans">
            {/* Header */}
            <header className="py-4 px-6 border-b border-gray-800">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        {logoUrl && <Image src={logoUrl} alt={`${instructorName} Logo`} width={120} height={30} className="object-contain" />}
                        {!logoUrl && <h1 className="text-xl font-bold">{instructorName}</h1>}
                    </div>
                    <nav className="flex items-center gap-4">
                         {contactEmail && <Button asChild><Link href={`mailto:${contactEmail}`}>Contact Me</Link></Button>}
                         {resumeUrl && <Button asChild variant="outline"><Link href={resumeUrl} target="_blank">My Resume</Link></Button>}
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="text-center py-20 px-4 bg-gray-900">
                <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tight">{heroHeadline}</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">{heroSubheadline}</p>
                <Button size="lg" className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">View My Courses</Button>
            </section>

            {/* About Me Section */}
            <section className="py-20 px-4 bg-gray-800/50">
                <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-1">
                        <Image src={profileImageUrl} alt={instructorName} width={400} height={400} className="rounded-full aspect-square object-cover mx-auto max-w-[200px]" />
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="text-3xl font-bold font-heading">About Me</h3>
                        <Separator className="my-4 bg-gray-700" />
                        <p className="text-gray-400 whitespace-pre-wrap">{aboutMe}</p>
                        <div className="flex gap-4 mt-6">
                           {socials.twitter && <Button asChild variant="ghost" size="icon" className="hover:bg-gray-700"><a href={socials.twitter} target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5" /></a></Button>}
                           {socials.linkedin && <Button asChild variant="ghost" size="icon" className="hover:bg-gray-700"><a href={socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a></Button>}
                           {socials.youtube && <Button asChild variant="ghost" size="icon" className="hover:bg-gray-700"><a href={socials.youtube} target="_blank" rel="noopener noreferrer"><Youtube className="h-5 w-5" /></a></Button>}
                        </div>
                    </div>
                </div>
            </section>

             {/* Testimonials */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-20 px-4 bg-gray-900">
                     <div className="container mx-auto">
                        <h3 className="text-3xl font-bold font-heading text-center mb-12">What Students Are Saying</h3>
                        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                            {testimonials.map(t => (
                                <blockquote key={t.id} className="p-6 bg-gray-800 rounded-lg">
                                    <p className="text-gray-300">"{t.quote}"</p>
                                    <footer className="mt-4 text-sm font-semibold text-white">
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
                 <section className="py-16 px-4 bg-gray-800/50">
                    <div className="container mx-auto text-center">
                        <h4 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-8">As Seen On</h4>
                        <div className="flex justify-center items-center gap-8 flex-wrap">
                            {featuredOn.map(f => (
                                <Link key={f.id} href={f.url} target="_blank" rel="noopener noreferrer">
                                     {f.imageUrl && <Image src={f.imageUrl} alt={f.title} width={150} height={40} className="object-contain contrast-0 brightness-200" data-ai-hint={f.imageHint || ''} />}
                                </Link>
                            ))}
                        </div>
                    </div>
                 </section>
            )}
            
            {/* My Courses Section */}
             <section className="py-20 px-4 bg-gray-900">
                <div className="container mx-auto">
                    <h3 className="text-3xl font-bold font-heading text-center mb-12">My Courses</h3>
                    {courses.length > 0 ? (
                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                 <section className="py-20 px-4 bg-gray-800/50">
                    <div className="container mx-auto">
                        <h3 className="text-3xl font-bold font-heading text-center mb-12">My Latest Content</h3>
                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                            {featuredContent.map(item => (
                                <Link key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
                                    <div className="bg-gray-800 rounded-lg overflow-hidden">
                                        {item.imageUrl && (
                                            <div className="relative aspect-video">
                                                <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={item.imageHint || 'abstract'} />
                                            </div>
                                        )}
                                        <div className="p-6">
                                            <h4 className="font-semibold text-xl group-hover:text-primary">{item.title}</h4>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

             {/* Footer */}
            <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-800">
                 <p>&copy; {new Date().getFullYear()} {instructorName}. All rights reserved.</p>
            </footer>
        </div>
    );
}
