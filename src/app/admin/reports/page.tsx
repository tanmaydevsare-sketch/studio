import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Reports</h2>
        <p className="mt-2 text-muted-foreground">
          Generate and view reports for your institution.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="h-6 w-6" />
            Institution Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A list of downloadable reports for the institution will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
