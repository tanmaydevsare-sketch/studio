import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home } from 'lucide-react';

export default function ParentDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Parent Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Here's an overview of your children's activities.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-6 w-6" />
            Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A summary of your children's progress and upcoming deadlines will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
