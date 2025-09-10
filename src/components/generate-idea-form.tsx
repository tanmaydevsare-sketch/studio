
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCourseIdea, type CourseIdeaState } from '@/app/actions';
import { Loader2, Wand2, PlusCircle, ArrowRight } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { Course } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full" size="lg">
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
            ) : (
                <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Structure
                </>
            )}
        </Button>
    )
}

export function GenerateIdeaForm() {
    const initialState: CourseIdeaState = {};
    const [state, dispatch] = useFormState(getCourseIdea, initialState);
    const { toast } = useToast();
    const router = useRouter();
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.message && state.message !== 'Successfully generated course structure.') {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.message,
            });
        }
    }, [state, toast]);

    const handleCreateCourse = () => {
        if (!state.courseStructure) return;

        // In a real app, this would be an API call to a database.
        // Here, we simulate creating a new course and redirecting.
        const newCourseId = state.courseStructure.title.toLowerCase().replace(/\s+/g, '-').slice(0, 50);
        
        const newCourse: Course = {
            id: newCourseId,
            title: state.courseStructure.title,
            description: state.courseStructure.description,
            category: 'Uncategorized',
            instructor: 'Jane Doe', // Assuming the logged in user
            imageUrl: `https://picsum.photos/seed/${newCourseId}/600/400`,
            imageHint: 'abstract illustration',
            modules: state.courseStructure.modules.map((mod, modIndex) => ({
                id: `module-${Date.now()}-${modIndex}`,
                title: mod.title,
                lessons: mod.lessons.map((les, lesIndex) => ({
                    id: `lesson-${Date.now()}-${modIndex}-${lesIndex}`,
                    title: les.title,
                    type: les.type,
                    duration: 10, // default duration
                    content: '',
                }))
            })),
        };

        console.log("Simulating course creation with this data:", newCourse);
        
        // This is a workaround to pass data to the next page without a real database.
        // In a real app, you would just save to the DB and redirect.
        sessionStorage.setItem('newly-created-course', JSON.stringify(newCourse));

        toast({
            title: "Course Created!",
            description: `"${newCourse.title}" is ready for editing.`,
        });

        router.push(`/instructor/courses/${newCourseId}/edit`);
    }

    // Reset form when the result is shown
    useEffect(() => {
        if (state.courseStructure) {
            formRef.current?.reset();
        }
    }, [state.courseStructure]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>AI Course Generator</CardTitle>
                <CardDescription>
                    Stuck for ideas? Enter a topic and let our AI create a structured course outline for you.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form ref={formRef} action={dispatch} className="space-y-4">
                    <div className="space-y-2">
                        <Textarea
                            id="topic"
                            name="topic"
                            placeholder="e.g., 'Introduction to Quantum Computing'"
                            required
                            className="min-h-[100px]"
                        />
                        {state?.errors?.topic && (
                            <p className="text-sm font-medium text-destructive">{state.errors.topic[0]}</p>
                        )}
                    </div>
                    <SubmitButton />
                </form>

                {state?.courseStructure && (
                    <div className="mt-6 border-t pt-6">
                        <h3 className="text-xl font-bold font-heading mb-1">{state.courseStructure.title}</h3>
                        <p className="text-muted-foreground mb-4">{state.courseStructure.description}</p>
                        
                        <Accordion type="single" collapsible className="w-full" defaultValue="module-0">
                            {state.courseStructure.modules.map((module, index) => (
                                <AccordionItem value={`module-${index}`} key={index}>
                                    <AccordionTrigger className="text-base font-semibold">{module.title}</AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-2 pl-4">
                                            {module.lessons.map((lesson, lessonIndex) => (
                                                <li key={lessonIndex} className="text-sm text-muted-foreground">
                                                    <span className="font-medium text-foreground">{lesson.title}</span> ({lesson.type})
                                                </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        
                        <Button onClick={handleCreateCourse} className="w-full mt-6" size="lg">
                            <PlusCircle className="mr-2 h-5 w-5" />
                            Create This Course & Start Editing
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
