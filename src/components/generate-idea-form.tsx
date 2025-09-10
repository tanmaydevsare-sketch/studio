'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCourseIdea, type CourseIdeaState } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full">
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

    useEffect(() => {
        if (state.message && state.message !== 'Successfully generated course structure.') {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.message,
            });
        }
    }, [state, toast]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>AI Course Idea Generator</CardTitle>
                <CardDescription>
                    Stuck for ideas? Enter a topic and let our AI create a structured course outline for you.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={dispatch} className="space-y-4">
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
                    <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-2">Suggested Course Structure</h3>
                        <div className="p-4 bg-muted rounded-md whitespace-pre-wrap font-mono text-sm">
                            {state.courseStructure}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
