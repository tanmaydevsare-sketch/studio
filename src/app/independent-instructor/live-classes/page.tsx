import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Video } from 'lucide-react';

export default function LiveClassesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
        <p className="mt-2 text-muted-foreground">
          Host live webinars and workshops.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="h-6 w-6" />
            Live Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Your live event schedule and management tools will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
