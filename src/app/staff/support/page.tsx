
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Wrench, LifeBuoy, Book, PlusCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function StudentSupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Student Support</h2>
        <p className="mt-2 text-muted-foreground">
          Provide non-academic support and guidance to students.
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <PlusCircle className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Create Support Ticket</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <CardDescription>
              Create a ticket for a technical issue on behalf of a student or for yourself.
            </CardDescription>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/support/tickets">Create Ticket <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Book className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>View Knowledge Base</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <CardDescription>
              Find help articles, step-by-step guides, and tutorials to resolve common issues.
            </CardDescription>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/support/knowledge-base">Browse Articles <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <LifeBuoy className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Contact IT</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <CardDescription>
              Get in touch with the central IT department for urgent institutional issues.
            </CardDescription>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="mailto:it-support@institution.com">Email IT Support <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
