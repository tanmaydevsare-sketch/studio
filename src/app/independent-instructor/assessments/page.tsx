
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileCheck } from 'lucide-react';

export default function AssessmentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Examinations</h2>
        <p className="mt-2 text-muted-foreground">
          Create and manage quizzes and assignments for your courses.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="h-6 w-6" />
            Examination Manager
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Tools for creating and managing course examinations will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
