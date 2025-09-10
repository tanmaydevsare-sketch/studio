
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { GraduationCap, BookCheck, Verified, CircleDotDashed } from 'lucide-react';

const submissions = [
  { student: "Alice Johnson", course: "Intro to Web Dev", assignment: "HTML Final Project", submitted: "2 hours ago" },
  { student: "Bob Williams", course: "Advanced JavaScript", assignment: "Promise Chain Exercise", submitted: "Yesterday" },
  { student: "Charlie Brown", course: "Intro to Web Dev", assignment: "CSS Box Model HW", submitted: "3 days ago" },
];

export default function GradingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading & Certificates</h2>
        <p className="mt-2 text-muted-foreground">
          A unified hub for all grading tasks and certificate management.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookCheck className="h-6 w-6" />
            Submission Queue
          </CardTitle>
          <CardDescription>
            A centralized list of all pending student submissions that require manual grading.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {submissions.map((sub, i) => (
              <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{sub.assignment}</h3>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">{sub.student}</span> in <span className="italic">{sub.course}</span>
                  </p>
                   <p className="text-xs text-muted-foreground">Submitted: {sub.submitted}</p>
                </div>
                <Button>Grade Now</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CircleDotDashed className="h-6 w-6" />Gradebook</CardTitle>
             <CardDescription>
              Overview of grade distribution across all courses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">A gradebook overview will be displayed here.</p>
             <Button variant="outline" className="mt-4">View Gradebook</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Verified className="h-6 w-6" />Certificate Management</CardTitle>
             <CardDescription>
              Track and issue course completion certificates.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Certificate management tools and a link to the certificate designer will be displayed here.</p>
            <Button variant="outline" className="mt-4">Manage Certificates</Button>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
