import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function CommunicationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          Engage with your students and potential customers.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            Communication Hub
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Tools for messaging students and managing public comments will be available here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
