import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket } from 'lucide-react';

export default function TicketsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Tickets</h2>
        <p className="mt-2 text-muted-foreground">
          Manage and respond to user support tickets.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ticket className="h-6 w-6" />
            Support Queue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">The technical support ticket queue and management tools will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
