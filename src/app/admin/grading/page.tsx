
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Award, Percent, Users, CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const stats = [
    { title: 'Overall Average', value: '86%', icon: Percent },
    { title: 'Graded Assignments', value: '4,320', icon: CheckSquare },
    { title: 'Certificates Issued', value: '890', icon: Award },
    { title: 'Students with Passing Grades', value: '1,150', icon: Users },
];

export default function GradingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading & Certificates</h2>
        <p className="mt-2 text-muted-foreground">
          Oversee grading and certificate issuance for your institution.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map(stat => (
              <Card key={stat.title}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                  </CardContent>
              </Card>
          ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            Grading Dashboard
          </CardTitle>
          <CardDescription>High-level overview of grading status and certificate issuance across the institution.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <p className="text-muted-foreground">A more detailed dashboard with charts and tables for institutional grading, student progress, and certificate management would be displayed here.</p>
            <div className="flex gap-4">
                <Button asChild>
                    <Link href="/instructor/grading">Go to Instructor Grading View</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/instructor/certificates">Manage Certificate Templates</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
