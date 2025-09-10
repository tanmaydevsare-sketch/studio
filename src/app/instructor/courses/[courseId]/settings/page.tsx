
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CourseSettingsPage({ params }: { params: { courseId: string }}) {
  return (
    <div className="space-y-6">
        <div>
            <Link href={`/instructor/courses/${params.courseId}/edit`} className="text-sm text-primary hover:underline flex items-center gap-1 mb-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Course Builder
            </Link>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Course Settings</h2>
            <p className="mt-1 text-muted-foreground">
                Manage your course details, pricing, and publication status.
            </p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>General Information</CardTitle>
                <CardDescription>Update the basic details of your course.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="course-title">Course Title</Label>
                    <Input id="course-title" defaultValue="Introduction to Web Development" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="course-description">Course Description</Label>
                    <Textarea id="course-description" className="min-h-[120px]" defaultValue="Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites." />
                </div>
                <Button>Save Changes</Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Danger Zone</CardTitle>
                <CardDescription>Manage destructive actions for this course.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
                <div>
                    <p className="font-semibold">Delete this course</p>
                    <p className="text-sm text-muted-foreground">Once you delete a course, there is no going back. Please be certain.</p>
                </div>
                <Button variant="destructive">Delete Course</Button>
            </CardContent>
        </Card>
    </div>
  );
}
