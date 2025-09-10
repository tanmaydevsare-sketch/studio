import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Book } from 'lucide-react';

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Knowledge Base</h2>
        <p className="mt-2 text-muted-foreground">
          Maintain the platform's help articles and documentation.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Book className="h-6 w-6" />
            Article Editor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Tools for creating and editing knowledge base articles will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
