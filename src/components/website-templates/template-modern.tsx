
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CourseCard } from '@/components/course-card';
import { Twitter, Linkedin, Youtube } from 'lucide-react';
import type { InstructorWebsiteData } from '@/lib/types';

interface TemplateProps {
    data: InstructorWebsiteData;
}

export function TemplateModern({ data }: TemplateProps) {
    const { instructorName, heroHeadline, heroSubheadline, aboutMe, courses, profileImageUrl, socials, testimonials } = data;

    return (
        <div className="bg-gray-900 text-white">
            {/* Hero Section */}
            <section className="text-center py-20 px-4 bg-gray-900">
                <h1 className="text-4xl md:text-5xl font-bold font-heading tracking-tight">{heroHeadline}</h1>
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
                        <h2 className="text-3xl font-bold font-heading">About Me</h2>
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
                        <h2 className="text-3xl font-bold font-heading text-center mb-12">What Students Are Saying</h2>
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
            
            {/* My Courses Section */}
             <section className="py-20 px-4 bg-gray-800/50">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold font-heading text-center mb-12">My Courses</h2>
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

             {/* Footer */}
            <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-800">
                 <p>&copy; {new Date().getFullYear()} {instructorName}. All rights reserved.</p>
            </footer>
        </div>
    );
}
