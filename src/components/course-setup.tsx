
'use client';

import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Upload } from 'lucide-react';
import React from 'react';

interface CourseSetupProps {
    course: Course;
    onCourseChange: (data: Partial<Course>) => void;
}

export function CourseSetup({ course, onCourseChange }: CourseSetupProps) {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onCourseChange({ [name]: value });
    };
    
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const newImageUrl = URL.createObjectURL(file);
            onCourseChange({ imageUrl: newImageUrl });
        }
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
                        <Label className="space-y-2">
                            <span>Course Title</span>
                            <Input
                                name="title"
                                value={course.title}
                                onChange={handleInputChange}
                                placeholder="e.g., Mastering Next.js"
                                className="text-lg"
                            />
                        </Label>
                        <Label className="space-y-2">
                           <span>Course Description</span>
                            <Textarea
                                name="description"
                                value={course.description}
                                onChange={handleInputChange}
                                placeholder="A brief, engaging summary of what this course is about."
                                className="min-h-[120px]"
                            />
                        </Label>
                        <Label className="space-y-2">
                            <span>Category</span>
                            <Input
                                name="category"
                                value={course.category}
                                onChange={handleInputChange}
                                placeholder="e.g., Programming"
                            />
                        </Label>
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
                        <Button variant="outline" className="w-full mt-2" onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" />
                            Change Image
                        </Button>
                        <Input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleImageChange}
                          className="hidden"
                          accept="image/*"
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
