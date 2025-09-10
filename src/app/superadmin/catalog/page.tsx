import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export default function GlobalCatalogPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Global Catalog</h2>
        <p className="mt-2 text-muted-foreground">
          Manage all courses available on the platform.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            Platform Course Catalog
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table to manage all courses across the entire platform will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
