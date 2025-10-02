import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home } from 'lucide-react';

export default function StaffDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Staff Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Access your administrative tools from here.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-6 w-6" />
            Quick Access
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Links to your primary responsibilities like enrollment and student support will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
