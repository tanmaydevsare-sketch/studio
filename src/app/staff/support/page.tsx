
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wrench, LifeBuoy, Book, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const supportLinks = [
    { title: 'Create Support Ticket', description: 'Create a ticket for a technical issue.', icon: PlusCircle, href: '/support/tickets' },
    { title: 'View Knowledge Base', description: 'Find help articles and tutorials.', icon: Book, href: '/support/knowledge-base' },
    { title: 'Contact IT', description: 'Get in touch with the IT department for urgent issues.', icon: LifeBuoy, href: '#' },
]

export default function StudentSupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Student Support</h2>
        <p className="mt-2 text-muted-foreground">
          Provide non-academic support and guidance to students.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-6 w-6" />
            Student Support Center
          </CardTitle>
          <CardDescription>
            Access resources and tools to assist students with their non-academic needs.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
           {supportLinks.map(link => (
            <div key={link.title} className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
                <link.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold">{link.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 mb-4">{link.description}</p>
                <Button asChild>
                    <Link href={link.href}>Go to Page</Link>
                </Button>
            </div>
           ))}
        </CardContent>
      </Card>
    </div>
  );
}
