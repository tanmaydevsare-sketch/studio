
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench } from 'lucide-react';

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Support</h2>
        <p className="mt-2 text-muted-foreground">
          Get help with your courses or the platform.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-6 w-6" />
            Support Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Support resources and contact information will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
