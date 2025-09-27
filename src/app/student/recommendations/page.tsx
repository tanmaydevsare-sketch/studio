
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link as LinkIcon } from 'lucide-react';

export default function RecommendedLinksPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Recommended Links</h2>
        <p className="mt-2 text-muted-foreground">
          Useful resources and links recommended by your instructors.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LinkIcon className="h-6 w-6" />
            Resource Hub
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A list of recommended links and resources will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
