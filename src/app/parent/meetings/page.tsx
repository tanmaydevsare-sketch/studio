import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export default function MeetingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Meetings</h2>
        <p className="mt-2 text-muted-foreground">
          Schedule and view meetings with instructors.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            Parent-Teacher Meetings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A calendar for scheduling and viewing meetings with your children's instructors will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
