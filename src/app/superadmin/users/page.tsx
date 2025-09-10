import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';

export default function GlobalUsersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Global Users</h2>
        <p className="mt-2 text-muted-foreground">
          View and manage all users on the platform.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-6 w-6" />
            All Platform Users
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table of all users across the entire platform will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
