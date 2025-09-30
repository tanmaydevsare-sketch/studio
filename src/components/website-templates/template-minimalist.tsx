
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/course-card';
import { Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import type { InstructorWebsiteData } from '@/lib/types';

interface TemplateProps {
    data: InstructorWebsiteData;
}

export function TemplateMinimalist({ data }: TemplateProps) {
    const { instructorName, heroHeadline, heroSubheadline, aboutMe, courses, profileImageUrl, socials, testimonials } = data;
    
    return (
        <div className="bg-white text-gray-800 dark:bg-neutral-950 dark:text-gray-200 font-sans">
            {/* Hero Section */}
            <section className="py-28 px-4">
                <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-5xl font-bold leading-tight tracking-tighter">{heroHeadline}</h1>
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
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">About Me</h2>
                    <p className="mt-8 text-xl lg:text-2xl leading-relaxed whitespace-pre-wrap">{aboutMe}</p>
                </div>
            </section>

            {/* Testimonials */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-28 px-4">
                    <div className="container mx-auto max-w-3xl text-center">
                         <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-12">What Students Say</h2>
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
            
            {/* My Courses Section */}
            <section className="py-28 px-4 bg-gray-50 dark:bg-neutral-900 border-y">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">My Courses</h2>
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
