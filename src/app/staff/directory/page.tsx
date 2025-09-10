import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Folder } from 'lucide-react';

export default function StudentDirectoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Student Directory</h2>
        <p className="mt-2 text-muted-foreground">
          Manage the institution's student directory.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Folder className="h-6 w-6" />
            Student Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">The student directory and management tools will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
