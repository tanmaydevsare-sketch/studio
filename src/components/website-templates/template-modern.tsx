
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

export function TemplateModern({ instructorName, heroHeadline, heroSubheadline, aboutMe, instructorCourses }: TemplateProps) {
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
                        <Image src="https://picsum.photos/seed/user-avatar/400/400" alt={instructorName} width={400} height={400} className="rounded-full aspect-square object-cover mx-auto max-w-[200px]" />
                    </div>
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-bold font-heading">About Me</h2>
                        <Separator className="my-4 bg-gray-700" />
                        <p className="text-gray-400 whitespace-pre-wrap">{aboutMe}</p>
                        <div className="flex gap-4 mt-6">
                            <Button variant="ghost" size="icon" className="hover:bg-gray-700"><Twitter className="h-5 w-5" /></Button>
                            <Button variant="ghost" size="icon" className="hover:bg-gray-700"><Linkedin className="h-5 w-5" /></Button>
                            <Button variant="ghost" size="icon" className="hover:bg-gray-700"><Youtube className="h-5 w-5" /></Button>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* My Courses Section */}
             <section className="py-20 px-4 bg-gray-900">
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

             {/* Footer */}
            <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-800">
                 <p>&copy; {new Date().getFullYear()} {instructorName}. All rights reserved.</p>
            </footer>
        </div>
    );
}
