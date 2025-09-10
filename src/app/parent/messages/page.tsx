import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Messages</h2>
        <p className="mt-2 text-muted-foreground">
          Communicate with your children's instructors.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-6 w-6" />
            Inbox
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Your message inbox for communicating with instructors will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
