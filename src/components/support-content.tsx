
'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Book, LifeBuoy, Ticket } from 'lucide-react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { useState, useEffect } from 'react';

export function SupportContent() {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    setRole(storedRole);
  }, []);

  const content = (
    <div className="max-w-4xl mx-auto space-y-8">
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

  if (role === 'Staff') {
    return (
      <DialogContent>
        <DialogHeader>
            <DialogTitle>Support</DialogTitle>
            <DialogDescription>
                Find resources or contact our support team.
            </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p>Support resources and contact information would appear here for staff.</p>
        </div>
      </DialogContent>
    )
  }

  return content;
}
