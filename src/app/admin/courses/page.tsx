
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, PlusCircle, Search, MoreHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { courses } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ManageCoursesPage() {
  const [isAddCourseOpen, setIsAddCourseOpen] = React.useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Manage Courses</h2>
        <p className="mt-2 text-muted-foreground">
          Oversee all courses within the institution.
        </p>
      </div>
      <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-6 w-6" />
                        Institution Course Catalog
                    </CardTitle>
                    <CardDescription>A list of all available courses in your institution.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative flex-1 md:grow-0">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search courses..."
                        className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                      />
                    </div>
                     <Dialog open={isAddCourseOpen} onOpenChange={setIsAddCourseOpen}>
                        <DialogTrigger asChild>
                            <Button>
                              <PlusCircle className="mr-2 h-4 w-4" /> Add Course
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Create New Course</DialogTitle>
                                <DialogDescription>
                                    Fill in the details to create a new course for your institution.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="new-course-title">Course Title</Label>
                                    <Input id="new-course-title" placeholder="e.g., Introduction to Python" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="new-course-desc">Description</Label>
                                    <Textarea id="new-course-desc" placeholder="A brief summary of the course." />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsAddCourseOpen(false)}>Cancel</Button>
                                <Button onClick={() => setIsAddCourseOpen(false)}>Create Course</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full space-y-2">
            {courses.map(course => (
              <AccordionItem value={course.id} key={course.id} className="border rounded-lg hover:bg-accent/50 data-[state=open]:bg-accent/50">
                 <div className="flex items-center w-full p-2 pr-4 font-medium text-left">
                    <AccordionTrigger className="flex-1 hover:no-underline p-0">
                        <div className="grid grid-cols-[2fr,1fr,1fr,1fr,auto] items-center w-full gap-4">
                            <div className="flex items-center gap-4">
                                <Image src={course.imageUrl} alt={course.title} width={100} height={56} className="rounded-md object-cover" />
                                <div className="font-medium">{course.title}</div>
                            </div>
                            <div>{course.instructor}</div>
                            <div>150</div>
                            <div><Badge variant="default">Published</Badge></div>
                            <div className="flex items-center justify-end gap-2">
                                {/* The chevron is now part of the trigger */}
                                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                            </div>
                        </div>
                    </AccordionTrigger>
                    <div className="flex items-center justify-end gap-2 ml-4">
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Unpublish</DropdownMenuItem>
                            <DropdownMenuSeparator/>
                            <DropdownMenuItem className="text-red-600">Archive</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                 </div>
                <AccordionContent>
                    <div className="p-4 bg-muted/20 rounded-b-lg ml-12 border-l-2 border-primary/20">
                         <h4 className="font-semibold mb-2">Course Description</h4>
                         <p className="text-sm text-muted-foreground">{course.description}</p>
                    </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
