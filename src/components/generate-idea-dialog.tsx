
'use client';

import { useActionState, useFormStatus, useEffect, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { getCourseIdea, type CourseIdeaState } from '@/app/actions';
import { Loader2, Wand2, PlusCircle } from 'lucide-react';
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

interface GenerateIdeaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCourseGenerated: (course: Course) => void;
}

export function GenerateIdeaDialog({ open, onOpenChange, onCourseGenerated }: GenerateIdeaDialogProps) {
    const initialState: CourseIdeaState = {};
    const [state, action] = useActionState(getCourseIdea, initialState);

    useEffect(() => {
        if (state?.message && !state.courseStructure && !state.errors) {
            // This will show an alert if the server action returns a generic error message.
            // Form validation errors are handled inline.
            alert(`Error Generating Course: ${state.message}`);
        }
    }, [state]);

    const handleCreateCourse = () => {
        if (!state.courseStructure) return;

        const newCourseId = state.courseStructure.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50) + `-${Date.now()}`;
        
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
        
        onCourseGenerated(newCourse);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                 <DialogHeader>
                    <DialogTitle>AI Course Generator</DialogTitle>
                    <DialogDescription>
                        Stuck for ideas? Enter a topic and let our AI create a structured course outline for you.
                    </DialogDescription>
                </DialogHeader>
                
                <form action={action} className="space-y-4">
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
                            Create & Edit This Course
                        </Button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
