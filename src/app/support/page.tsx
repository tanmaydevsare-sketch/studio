
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Book, LifeBuoy, Ticket } from 'lucide-react';
import Link from 'next/link';

export default function SupportPage() {
  const router = useRouter();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
        <Button variant="outline" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
        </Button>
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Support Center</h2>
        <p className="mt-2 text-muted-foreground">
          Need help? Find resources here or contact our support team.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
            <Link href="/support/knowledge-base">
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                        <Book className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <CardTitle>Knowledge Base</CardTitle>
                        <p className="text-sm text-muted-foreground">Browse helpful articles and FAQs.</p>
                    </div>
                </CardHeader>
            </Link>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
            <Link href="/support/tickets">
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                        <Ticket className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <CardTitle>Submit a Ticket</CardTitle>
                        <p className="text-sm text-muted-foreground">Get direct help from our support team.</p>
                    </div>
                </CardHeader>
            </Link>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LifeBuoy className="h-6 w-6" />
            Contact Us
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            If you need immediate assistance, you can reach out to us directly via email at <a href="mailto:support@academix.com" className="text-primary underline">support@academix.com</a>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
