import { GenerateIdeaForm } from '@/components/generate-idea-form';
import { Lightbulb } from 'lucide-react';

export default function CreatePage() {
    return (
        <div className="max-w-4xl mx-auto">
             <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Create & Inspire</h2>
                <p className="mt-2 text-muted-foreground">
                    Generate a complete course outline with AI and start building in seconds.
                </p>
            </div>

            <div className="mt-8">
                <GenerateIdeaForm />
            </div>
        </div>
    );
}
