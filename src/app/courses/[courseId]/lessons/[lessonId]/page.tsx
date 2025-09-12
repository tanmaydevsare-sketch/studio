

import { courses } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, ArrowRight, PlayCircle, FileText, HelpCircle, Bot, BrainCircuit, BookCopy, Layers, Package } from 'lucide-react';
import type { Lesson, Module } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';

const lessonTypeIcons: Record<Lesson['type'], React.ElementType> = {
    video: PlayCircle,
    text: FileText,
    quiz: HelpCircle,
    roleplay: Bot,
    scenario: BrainCircuit,
    flashcard: BookCopy,
    'drag-and-drop': Layers,
    'html-package': Package,
    'interactive-video': PlayCircle, // fallback icon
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
        switch(lesson?.type) {
            case 'video':
                return (
                    <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
                        <PlayCircle className="h-16 w-16 text-white/50" />
                    </div>
                );
            case 'text':
                return <p>This is the text content for the lesson. It would contain detailed explanations, code snippets, and examples to help you understand the topic better. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>;
            case 'quiz':
                return <p>This would be an interactive quiz to test your knowledge.</p>;
            case 'roleplay':
                return <p>This would be an AI-powered chat roleplay to practice real-world scenarios.</p>;
             case 'scenario':
                return <p>This would be an interactive scenario with branching logic.</p>;
            case 'flashcard':
                return <p>This would be a deck of interactive flashcards.</p>;
            case 'drag-and-drop':
                return <p>This would be a drag and drop matching activity.</p>;
            case 'html-package':
                return <p>This would be an embedded interactive HTML package.</p>;
            case 'interactive-video':
                 return <p>This would be an interactive video with questions.</p>;
            default:
                return <p>Lesson content not available.</p>;
        }
    }

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-full">
            <div className="flex-1 lg:max-w-[70%]">
                <div className="space-y-4">
                     <Link href={`/courses/${course.id}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                        <ArrowLeft className="h-4 w-4" />
                        Back to {course.title}
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold font-heading">{lesson.title}</h1>
                    <div className="prose dark:prose-invert max-w-none">
                        {renderLessonContent()}
                    </div>
                    <div className="flex justify-between items-center mt-8 pt-4 border-t">
                        {prev ? (
                            <Button asChild variant="outline">
                                <Link href={`/courses/${course.id}/lessons/${prev.lesson.id}`}>
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Previous
                                </Link>
                            </Button>
                        ) : <div />}
                        <Button>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark as Complete
                        </Button>
                         {next ? (
                            <Button asChild variant="outline">
                                <Link href={`/courses/${course.id}/lessons/${next.lesson.id}`}>
                                    Next
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </Link>
                            </Button>
                        ) : <div />}
                    </div>
                </div>
            </div>
            <aside className="w-full lg:w-[30%] lg:max-w-xs">
                <Card>
                    <CardHeader>
                        <CardTitle>Course Lessons</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ScrollArea className="h-[60vh]">
                            <ul className="p-2 space-y-1">
                                {course.modules.map(module => (
                                    <li key={module.id}>
                                        <h4 className="font-semibold px-2 py-1 text-muted-foreground text-sm">{module.title}</h4>
                                        <ul className="space-y-1">
                                            {module.lessons.map(l => {
                                                const Icon = lessonTypeIcons[l.type];
                                                const isActive = l.id === params.lessonId;
                                                return (
                                                    <li key={l.id}>
                                                        <Link href={`/courses/${course.id}/lessons/${l.id}`} className={`flex items-center gap-3 p-2 rounded-md transition-colors ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-accent/50'}`}>
                                                            <Icon className="h-5 w-5 flex-shrink-0"/>
                                                            <span className="text-sm truncate">{l.title}</span>
                                                        </Link>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </aside>
        </div>
    );
}
