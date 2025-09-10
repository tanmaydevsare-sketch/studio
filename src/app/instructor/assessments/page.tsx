import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Edit } from 'lucide-react';

export default function AssessmentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Assessments</h2>
        <p className="mt-2 text-muted-foreground">
          Create and manage quizzes, assignments, and other assessments.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit className="h-6 w-6" />
            Assessment Manager
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Tools for creating and managing course assessments will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
