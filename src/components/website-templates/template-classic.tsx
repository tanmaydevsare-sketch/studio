
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CourseCard } from '@/components/course-card';
import { Twitter, Linkedin, Youtube } from 'lucide-react';
import type { Course } from '@/lib/types';

interface TemplateProps {
    instructorName: string;
    heroHeadline: string;
    heroSubheadline: string;
    aboutMe: string;
    instructorCourses: Course[];
}

export function TemplateClassic({ instructorName, heroHeadline, heroSubheadline, aboutMe, instructorCourses }: TemplateProps) {
    return (
        <div className="bg-background text-foreground">
            {/* Hero Section */}
            <section className="text-center py-24 px-4 bg-slate-50 dark:bg-slate-900/50 border-b">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold font-serif tracking-tight">{heroHeadline}</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">{heroSubheadline}</p>
                    <Button size="lg" className="mt-8 rounded-full">Explore My Courses</Button>
                </div>
            </section>

            {/* About Me Section */}
            <section className="py-24 px-4">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                    <Image src="https://picsum.photos/seed/user-avatar/400/400" alt={instructorName} width={150} height={150} className="rounded-full aspect-square object-cover mb-6" />
                    <h2 className="text-3xl font-bold font-serif">About Me</h2>
                    <Separator className="my-6 w-24 mx-auto" />
                    <p className="text-muted-foreground max-w-3xl whitespace-pre-wrap">{aboutMe}</p>
                    <div className="flex gap-4 mt-8">
                        <Button variant="outline" size="icon" className="rounded-full"><Twitter className="h-5 w-5" /></Button>
                        <Button variant="outline" size="icon" className="rounded-full"><Linkedin className="h-5 w-5" /></Button>
                        <Button variant="outline" size="icon" className="rounded-full"><Youtube className="h-5 w-5" /></Button>
                    </div>
                </div>
            </section>
            
            {/* My Courses Section */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50 border-t">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold font-serif text-center mb-12">My Courses</h2>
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
            <footer className="py-8 text-center text-muted-foreground text-sm border-t">
                 <p>&copy; {new Date().getFullYear()} {instructorName}. All rights reserved.</p>
            </footer>
        </div>
    );
}
