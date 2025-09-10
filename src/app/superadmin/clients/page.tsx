import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export default function ManageClientsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Manage Clients</h2>
        <p className="mt-2 text-muted-foreground">
          Manage B2B reseller clients.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-6 w-6" />
            Reseller Clients
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table for managing reseller clients will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
