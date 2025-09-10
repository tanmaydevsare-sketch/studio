import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function MyStudentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Students</h2>
        <p className="mt-2 text-muted-foreground">
          Manage the students enrolled in your courses.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-6 w-6" />
            Enrolled Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A list of your students and their progress will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
