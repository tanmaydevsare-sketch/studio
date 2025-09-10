import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCheck } from 'lucide-react';

export default function EnrollmentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Enrollments</h2>
        <p className="mt-2 text-muted-foreground">
          Manage user enrollments in courses.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="h-6 w-6" />
            Course Enrollments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table for managing student enrollments in courses will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
