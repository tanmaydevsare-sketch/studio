

'use client';

import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Upload } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';

interface CourseSetupProps {
    course: Course;
    setCourse: Dispatch<SetStateAction<Course>>;
}

export function CourseSetup({ course, setCourse }: CourseSetupProps) {

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCourse(prevCourse => {
            return { ...prevCourse, [name]: value };
        });
    };

    return (
        <Card className="border-0 shadow-none">
            <CardHeader>
                <CardTitle>Course Setup</CardTitle>
                <CardDescription>
                    Define the core details of your course. This is the first thing students will see.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Course Title</Label>
                            <Input
                                id="title"
                                name="title"
                                value={course.title}
                                onChange={handleInputChange}
                                placeholder="e.g., Mastering Next.js"
                                className="text-lg"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Course Description</Label>
                            <Textarea
                                id="description"
                                name="description"
                                value={course.description}
                                onChange={handleInputChange}
                                placeholder="A brief, engaging summary of what this course is about."
                                className="min-h-[120px]"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Input
                                id="category"
                                name="category"
                                value={course.category}
                                onChange={handleInputChange}
                                placeholder="e.g., Programming"
                            />
                        </div>
                         <Button>Save Changes</Button>
                    </div>
                    <div className="lg:col-span-1 space-y-2">
                        <Label>Course Image</Label>
                        <div className="relative aspect-video rounded-lg overflow-hidden border">
                            <Image
                                src={course.imageUrl}
                                alt={course.title}
                                fill
                                className="object-cover"
                                data-ai-hint={course.imageHint}
                            />
                        </div>
                        <Button variant="outline" className="w-full mt-2">
                            <Upload className="mr-2 h-4 w-4" />
                            Change Image
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
