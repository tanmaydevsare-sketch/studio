import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function GradingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading & Certificates</h2>
        <p className="mt-2 text-muted-foreground">
          Oversee grading and certificate issuance for your institution.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            Grading Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">An overview of institutional grading, progress, and certificate management tools will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
