
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Download, Users, CheckCircle, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

const reports = [
    { title: 'Student Progress Summary', description: 'Overall progress and scores for all students.', icon: Users },
    { title: 'Course Engagement Report', description: 'Detailed analytics on how students interact with course materials.', icon: Activity },
    { title: 'Completion Rate Analysis', description: 'Breakdown of course completion rates by course and cohort.', icon: CheckCircle },
    { title: 'Full Gradebook Export', description: 'A complete CSV export of all grades for all students.', icon: BarChart },
];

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
          <CardDescription>Download detailed reports on various aspects of your institution.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
            {reports.map(report => (
                <div key={report.title} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-start gap-4">
                        <report.icon className="h-6 w-6 text-muted-foreground mt-1" />
                        <div>
                            <h3 className="font-semibold">{report.title}</h3>
                            <p className="text-sm text-muted-foreground">{report.description}</p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
