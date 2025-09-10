import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Billing</h2>
        <p className="mt-2 text-muted-foreground">
          Manage your payouts and payment settings.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-6 w-6" />
            Payouts & Billing
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Your payout information and sales history will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
