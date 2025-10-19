
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wrench, LifeBuoy, Book, PlusCircle } from 'lucide-react';
import { QuickLink } from '@/components/quick-link';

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
            <QuickLink
                key={link.title}
                href={link.href}
                title={link.title}
                description={link.description}
                icon={link.icon}
            />
           ))}
        </CardContent>
      </Card>
    </div>
  );
}
