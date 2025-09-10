
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Wand2, BookOpen, LayoutGrid, List, TableIcon, Edit } from 'lucide-react';
import { courses } from '@/lib/data';
import type { Course } from '@/lib/types';
import { CourseCard } from '@/components/course-card';
import { CourseListItem } from '@/components/course-list-item';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { ScrollArea } from '@/components/ui/scroll-area';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type ViewType = 'list' | 'grid' | 'table';

const newCourseSchema = z.object({
  title: z.string().min(5, {
    message: 'Title must be at least 5 characters.',
  }),
  description: z.string().min(20, {
    message: 'Description must be at least 20 characters.',
  }),
  category: z.string({
    required_error: "Please select a category.",
  }),
});


export default function MyCoursesPage() {
  const [view, setView] = useState<ViewType>('list');
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof newCourseSchema>>({
      resolver: zodResolver(newCourseSchema),
      defaultValues: {
          title: '',
          description: '',
      },
  });

  function onSubmit(values: z.infer<typeof newCourseSchema>) {
      const newCourseId = values.title.toLowerCase().replace(/\s+/g, '-').slice(0, 50);
      const newCourse: Course = {
          id: newCourseId,
          title: values.title,
          description: values.description,
          category: values.category,
          instructor: 'Jane Doe', // Assuming the logged in user
          imageUrl: `https://picsum.photos/seed/${newCourseId}/600/400`,
          imageHint: 'abstract illustration',
          modules: [],
      };

      // In a real app, this would be an API call, and you'd update your global state.
      // Here, we use sessionStorage to pass the new course to the edit page.
      sessionStorage.setItem('newly-created-course', JSON.stringify(newCourse));
      
      console.log("New course created:", newCourse);

      toast({
          title: "Course Created!",
          description: `"${values.title}" has been successfully created.`,
      });
      
      // Close the dialog and redirect
      document.getElementById('close-dialog-button')?.click();
      router.push(`/instructor/courses/${newCourseId}/edit`);
  }

  const instructorCourses = courses.filter(c => c.instructor === 'Jane Doe' || c.instructor === 'John Smith');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Courses</h2>
            <p className="mt-2 text-muted-foreground">
              The primary area for all course and content management.
            </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
             <Dialog>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Start Building
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-heading">Course Management</DialogTitle>
                        <DialogDescription>
                            Create a new course from scratch or edit an existing one.
                        </DialogDescription>
                    </DialogHeader>
                    <Tabs defaultValue="create" className="mt-4">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="create">
                               <PlusCircle className="mr-2 h-4 w-4" /> Create New
                            </TabsTrigger>
                            <TabsTrigger value="edit">
                                <Edit className="mr-2 h-4 w-4" /> Edit Existing
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="create" className="py-4">
                             <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                    <FormField
                                        control={form.control}
                                        name="title"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Course Title</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g., 'Mastering Next.js 14'" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="description"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Course Description</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="Describe what students will learn..." {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="category"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Category</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select a course category" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="programming">Programming</SelectItem>
                                                        <SelectItem value="design">Design</SelectItem>
                                                        <SelectItem value="business">Business</SelectItem>
                                                        <SelectItem value="marketing">Marketing</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <DialogFooter>
                                        <DialogClose asChild>
                                          <Button type="button" variant="ghost" id="close-dialog-button">Cancel</Button>
                                        </DialogClose>
                                        <Button type="submit">Create and Edit Course</Button>
                                    </DialogFooter>
                                </form>
                            </Form>
                        </TabsContent>
                        <TabsContent value="edit" className="py-4">
                            <h4 className="font-semibold mb-4">Your Courses</h4>
                            <ScrollArea className="h-72">
                                <div className="space-y-2 pr-4">
                                {instructorCourses.map(course => (
                                     <div key={course.id} className="border p-3 rounded-lg flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">{course.title}</p>
                                            <p className="text-sm text-muted-foreground">{course.modules.length} modules</p>
                                        </div>
                                        <DialogClose asChild>
                                            <Button asChild size="sm">
                                                <Link href={`/instructor/courses/${course.id}/edit`}>
                                                   <Edit className="mr-2 h-3 w-3" /> Manage
                                                </Link>
                                            </Button>
                                        </DialogClose>
                                     </div>
                                ))}
                                </div>
                            </ScrollArea>
                        </TabsContent>
                    </Tabs>
                </DialogContent>
            </Dialog>
            <Button asChild variant="secondary">
                 <Link href="/create">
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate with AI
                </Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-6 w-6" />
              Your Course Catalog
            </CardTitle>
            <CardDescription>Manage your existing courses and their content.</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={view === 'list' ? 'default' : 'outline'} size="icon" onClick={() => setView('list')}>
              <List className="h-4 w-4" />
            </Button>
            <Button variant={view === 'grid' ? 'default' : 'outline'} size="icon" onClick={() => setView('grid')}>
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button variant={view === 'table' ? 'default' : 'outline'} size="icon" onClick={() => setView('table')}>
              <TableIcon className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {view === 'list' && (
            <div className="space-y-4">
              {instructorCourses.map(course => (
                <CourseListItem key={course.id} course={course} />
              ))}
            </div>
          )}
          {view === 'grid' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {instructorCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
          {view === 'table' && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course Title</TableHead>
                  <TableHead>Modules</TableHead>
                  <TableHead>Lessons</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {instructorCourses.map(course => (
                  <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.title}</TableCell>
                    <TableCell>{course.modules.length}</TableCell>
                    <TableCell>{course.modules.reduce((acc, m) => acc + m.lessons.length, 0)}</TableCell>
                    <TableCell><Badge variant="secondary">{course.category}</Badge></TableCell>
                    <TableCell className="text-right">
                       <div className="flex gap-2 justify-end flex-shrink-0">
                          <Button variant="outline" size="sm">Details</Button>
                          <Button asChild size="sm">
                            <Link href={`/instructor/courses/${course.id}/edit`}>
                               <Edit className="mr-2 h-3 w-3" /> Manage
                            </Link>
                          </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

    