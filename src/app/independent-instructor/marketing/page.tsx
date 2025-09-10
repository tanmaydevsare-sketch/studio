import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

export default function MarketingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Marketing Tools</h2>
        <p className="mt-2 text-muted-foreground">
          Promote your courses and grow your audience.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-6 w-6" />
            Creator Marketing
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Tools for creating coupons, managing affiliates, and running marketing campaigns will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
