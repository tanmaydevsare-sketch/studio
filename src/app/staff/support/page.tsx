import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench } from 'lucide-react';

export default function StudentSupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Student Support</h2>
        <p className="mt-2 text-muted-foreground">
          Provide non-academic support to students.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-6 w-6" />
            Student Support Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Resources and tools for providing student support will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
