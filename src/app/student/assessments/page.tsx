
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Edit } from 'lucide-react';

export default function MyAssessmentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Assessments</h2>
        <p className="mt-2 text-muted-foreground">
          View and complete your assignments and quizzes.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit className="h-6 w-6" />
            Upcoming Assessments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A list of your upcoming and past due assessments will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
