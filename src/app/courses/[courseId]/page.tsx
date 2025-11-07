

import { courses } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PlayCircle, FileText, Bot, BookCopy, Layers, Package, ListOrdered, GitCompareArrows, MousePointerClick, MessageSquareQuote, Pilcrow, Hash, HelpCircle, ChevronDown } from 'lucide-react';
import type { Lesson } from '@/lib/types';

const lessonTypeIcons: Record<Lesson['type'], React.ElementType> = {
    video: PlayCircle,
    text: FileText,
    quiz: HelpCircle,
    roleplay: Bot,
    flashcard: BookCopy,
    'drag-and-drop': Layers,
    'html-package': Package,
    ordering: ListOrdered,
    matching: GitCompareArrows,
    hotspot: MousePointerClick,
    'fill-in-the-blanks': MessageSquareQuote,
    'word-bank': Pilcrow,
    'numeric-entry': Hash,
};

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
    const course = courses.find(c => c.id === params.courseId);

    if (!course) {
        notFound();
    }

    const totalLessons = course.modules.reduce((acc, module) => acc + module.lessons.length, 0);
    const firstLessonId = course.modules[0]?.lessons[0]?.id;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                    <h1 className="text-3xl md:text-4xl font-bold font-heading">{course.title}</h1>
                    <p className="text-muted-foreground text-lg">{course.description}</p>
                    <p className="text-sm">Created by <span className="font-semibold text-primary">{course.instructor}</span></p>
                </div>
                <div className="md:col-span-1">
                    <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                        <Image src={course.imageUrl} alt={course.title} fill className="object-cover" data-ai-hint={course.imageHint} />
                    </div>
                     <Button asChild size="lg" className="w-full mt-4" disabled={!firstLessonId}>
                        <Link href={`/courses/${course.id}/lessons/${firstLessonId || ''}`}>
                            Start Learning
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold font-heading mb-4">Course Content</h2>
                <Accordion type="multiple" collapsible className="w-full" defaultValue={course.modules.map(m => `item-${m.id}`)}>
                    {course.modules.map((module) => (
                        <AccordionItem value={`item-${module.id}`} key={module.id}>
                            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                                {module.title}
                                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-2 p-2">
                                    {module.lessons.map(lesson => {
                                        const Icon = lessonTypeIcons[lesson.type] || FileText;
                                        return (
                                            <li key={lesson.id}>
                                                <Link href={`/courses/${course.id}/lessons/${lesson.id}`} className="flex items-center justify-between p-3 rounded-md hover:bg-accent/50 transition-colors">
                                                    <div className="flex items-center gap-4">
                                                        <Icon className="h-5 w-5 text-primary" />
                                                        <span className="font-medium">{lesson.title}</span>
                                                    </div>
                                                    <span className="text-sm text-muted-foreground">{lesson.duration} min</span>
                                                </Link>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
                {totalLessons === 0 && <p className="text-muted-foreground mt-4">Lessons are coming soon for this course!</p>}
            </div>
        </div>
    );
}
