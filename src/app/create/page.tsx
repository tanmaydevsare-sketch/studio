import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GenerateIdeaForm } from '@/components/generate-idea-form';
import { CreateCourseForm } from '@/components/create-course-form';
import { Lightbulb, PlusCircle } from 'lucide-react';

export default function CreatePage() {
    return (
        <div className="max-w-4xl mx-auto">
             <div>
                <h2 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">Create & Inspire</h2>
                <p className="mt-2 text-muted-foreground">
                    Generate course ideas with AI or build your course from scratch.
                </p>
            </div>

            <Tabs defaultValue="generate" className="mt-8">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="generate">
                        <Lightbulb className="mr-2 h-4 w-4" />
                        Generate Idea
                    </TabsTrigger>
                    <TabsTrigger value="create">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Course
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="generate">
                    <GenerateIdeaForm />
                </TabsContent>
                <TabsContent value="create">
                    <CreateCourseForm />
                </TabsContent>
            </Tabs>
        </div>
    );
}
