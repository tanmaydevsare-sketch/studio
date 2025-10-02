
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server } from 'lucide-react';

export default function SystemStatusPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">System Status</h2>
        <p className="mt-2 text-muted-foreground">
          Monitor the health and status of the platform.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-6 w-6" />
            Platform Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">System health metrics and status indicators will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
