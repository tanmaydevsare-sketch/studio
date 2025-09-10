import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MonitorPlay } from 'lucide-react';

export default function LiveClassesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
        <p className="mt-2 text-muted-foreground">
          Join live classes from independent instructors.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MonitorPlay className="h-6 w-6" />
            Upcoming Live Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A schedule of upcoming live classes and events will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
