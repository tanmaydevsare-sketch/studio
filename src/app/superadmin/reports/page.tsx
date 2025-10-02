
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Download, Users, Activity, CheckCircle } from 'lucide-react';


const reports = [
    { title: 'Platform Revenue Report', description: 'Detailed breakdown of all revenue streams.', icon: BarChart },
    { title: 'User Growth Analysis', description: 'Trends in user sign-ups across all roles.', icon: Users },
    { title: 'Course Catalog Stats', description: 'Engagement and completion metrics for all courses.', icon: Activity },
    { title: 'Full Data Export', description: 'A complete CSV export of all platform data.', icon: Download },
];


export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Reports</h2>
        <p className="mt-2 text-muted-foreground">
          View and download platform-wide analytics and reports.
        </p>
      </div>
      <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-6 w-6" />
                    Platform-Wide Reports
                </CardTitle>
                <CardDescription>Download detailed reports for the entire Academix platform.</CardDescription>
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
