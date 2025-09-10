import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';

export default function ManageAdminsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Manage Admins</h2>
        <p className="mt-2 text-muted-foreground">
          Onboard and manage direct-Admin institutions.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6" />
            Institution Admins
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table for managing institution admins will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
