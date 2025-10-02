

import { courses } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, ArrowRight, PlayCircle, FileText, Bot, BookCopy, Layers, Package, ListOrdered, GitCompareArrows, MousePointerClick, HelpCircle, MessageSquareQuote, Pilcrow, Hash, ChevronDown } from 'lucide-react';
import type { Lesson, Module } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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

function getNeighborLessons(courseId: string, lessonId: string) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return { prev: null, next: null };

    const allLessons: { lesson: Lesson; module: Module }[] = course.modules.flatMap(module =>
        module.lessons.map(lesson => ({ lesson, module }))
    );

    const currentIndex = allLessons.findIndex(l => l.lesson.id === lessonId);
    if (currentIndex === -1) return { prev: null, next: null };

    const prev = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
    const next = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

    return { prev, next };
}


export default function LessonPage({ params }: { params: { courseId: string, lessonId: string } }) {
    const course = courses.find(c => c.id === params.courseId);
    let lesson: Lesson | undefined;
    let currentModule: Module | undefined;

    if (course) {
        for (const module of course.modules) {
            const foundLesson = module.lessons.find(l => l.id === params.lessonId);
            if (foundLesson) {
                lesson = foundLesson;
                currentModule = module;
                break;
            }
        }
    }

    if (!course || !lesson || !currentModule) {
        notFound();
    }

    const { prev, next } = getNeighborLessons(params.courseId, params.lessonId);

    const renderLessonContent = () => {
        const lessonDescription = `This would be an interactive "${lesson?.type}" lesson.`;
        switch(lesson?.type) {
            case 'video':
                return (
                    <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
                        <PlayCircle className="h-16 w-16 text-white/50" />
                    </div>
                );
            case 'text':
                return <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: lesson.content?.text || 'This is the text content for the lesson. It would contain detailed explanations, code snippets, and examples to help you understand the topic better. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }} />;
            case 'quiz':
            case 'roleplay':
            case 'flashcard':
            case 'drag-and-drop':
            case 'html-package':
            case 'ordering':
            case 'matching':
            case 'hotspot':
            case 'fill-in-the-blanks':
            case 'word-bank':
            case 'numeric-entry':
                return <p>{lessonDescription}</p>;
            default:
                return <p>Lesson content not available.</p>;
        }
    }

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-full">
            <div className="flex-1 lg:max-w-[calc(100%-24rem)] xl:max-w-[calc(100%-28rem)]">
                <div className="space-y-6">
                    <div className="p-4 bg-background rounded-lg shadow-sm">
                        {renderLessonContent()}
                    </div>
                    
                    <div className="p-4 bg-background rounded-lg shadow-sm">
                        <h1 className="text-2xl md:text-3xl font-bold font-heading">{lesson.title}</h1>
                        <div className="mt-4 prose dark:prose-invert max-w-none">
                           <p>A more detailed description for the lesson would appear here, providing context, objectives, and supplementary information.</p>
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-center mt-8 pt-4 border-t">
                        {prev ? (
                            <Button asChild variant="outline" size="lg">
                                <Link href={`/courses/${course.id}/lessons/${prev.lesson.id}`}>
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Previous
                                </Link>
                            </Button>
                        ) : <div />}
                         {next ? (
                            <Button asChild size="lg">
                                <Link href={`/courses/${course.id}/lessons/${next.lesson.id}`}>
                                    Next Lesson
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </Link>
                            </Button>
                        ) : (
                             <Button size="lg">
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Complete Course
                            </Button>
                        )}
                    </div>
                </div>
            </div>
            <aside className="w-full lg:w-96 xl:w-[28rem]">
                <Card>
                    <CardHeader>
                        <CardTitle>{course.title}</CardTitle>
                        <CardDescription>
                            <Link href={`/courses/${course.id}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                                <ArrowLeft className="h-4 w-4" />
                                Back to Course Home
                            </Link>
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ScrollArea className="h-[70vh]">
                           <Accordion type="multiple" defaultValue={course.modules.map(m => `item-${m.id}`)} className="w-full">
                                {course.modules.map((module) => (
                                    <AccordionItem value={`item-${module.id}`} key={module.id} className="border-b-0">
                                        <div className="px-4 py-3 bg-muted/50 border-y flex items-center justify-between">
                                            <span className="text-base font-semibold">{module.title}</span>
                                            <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                                            </AccordionTrigger>
                                        </div>
                                        <AccordionContent>
                                            <ul className="space-y-1 p-2">
                                                {module.lessons.map(l => {
                                                    const Icon = lessonTypeIcons[l.type] || FileText;
                                                    const isActive = l.id === params.lessonId;
                                                    return (
                                                        <li key={l.id}>
                                                            <Link href={`/courses/${course.id}/lessons/${l.id}`} className={`flex items-start gap-3 p-3 rounded-md transition-colors ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-accent/50'}`}>
                                                                <Icon className="h-5 w-5 mt-0.5 flex-shrink-0"/>
                                                                <div className="flex-1">
                                                                    <span className="text-sm">{l.title}</span>
                                                                    <p className="text-xs text-muted-foreground">{l.duration} min</p>
                                                                </div>
                                                                 {isActive && <CheckCircle className="h-5 w-5 text-primary" />}
                                                            </Link>
                                                        </li>
                                                    )
                                                })}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </aside>
        </div>
    );
}
