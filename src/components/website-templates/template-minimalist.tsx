
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CourseCard } from '@/components/course-card';
import { Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import type { Course } from '@/lib/types';

interface TemplateProps {
    instructorName: string;
    heroHeadline: string;
    heroSubheadline: string;
    aboutMe: string;
    instructorCourses: Course[];
}

export function TemplateMinimalist({ instructorName, heroHeadline, heroSubheadline, aboutMe, instructorCourses }: TemplateProps) {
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
                         <Image src="https://picsum.photos/seed/user-avatar/400/400" alt={instructorName} width={300} height={300} className="rounded-full aspect-square object-cover" />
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
            
            {/* My Courses Section */}
            <section className="py-28 px-4">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">My Courses</h2>
                    {instructorCourses.length > 0 ? (
                        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {instructorCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground">You haven't published any courses yet.</p>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t text-gray-500 dark:text-gray-500">
                <div className="container mx-auto flex justify-between items-center">
                    <p className="text-sm">&copy; {new Date().getFullYear()} {instructorName}</p>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon"><Twitter className="h-5 w-5" /></Button>
                        <Button variant="ghost" size="icon"><Linkedin className="h-5 w-5" /></Button>
                        <Button variant="ghost" size="icon"><Youtube className="h-5 w-5" /></Button>
                    </div>
                </div>
            </footer>
        </div>
    );
}
