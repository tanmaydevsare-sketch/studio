import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users2 } from 'lucide-react';

export default function MyChildrenPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Children</h2>
        <p className="mt-2 text-muted-foreground">
          Manage and view the progress of your children.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users2 className="h-6 w-6" />
            Linked Children
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A list of your children and their activities will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
