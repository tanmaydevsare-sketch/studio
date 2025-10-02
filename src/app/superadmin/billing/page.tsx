
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Billing</h2>
        <p className="mt-2 text-muted-foreground">
          Handle top-level platform billing.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-6 w-6" />
            Platform Billing
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Platform-wide billing information, subscriptions, and revenue will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
