
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket } from 'lucide-react';

export default function AllTicketsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">All Tickets</h2>
        <p className="mt-2 text-muted-foreground">
          View and manage all support tickets across the platform.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ticket className="h-6 w-6" />
            Support Ticket Queue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table of all support tickets from all users will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
