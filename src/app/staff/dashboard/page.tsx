
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QuickLink } from '@/components/quick-link';
import { UserCheck, Folder, Wrench } from 'lucide-react';
import Link from 'next/link';

export default function StaffDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Staff Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Access your administrative tools from here.
        </p>
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Quick Access</CardTitle>
          <CardDescription>Jump to your primary responsibilities.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <QuickLink
            href="/staff/directory"
            title="Student Directory"
            description="View and manage student records."
            icon={Folder}
          />
          <QuickLink
            href="/staff/enrollments"
            title="Manage Enrollments"
            description="Enroll or unenroll students from courses."
            icon={UserCheck}
          />
          <QuickLink
            href="/staff/support"
            title="Student Support"
            description="Access tools to provide non-academic support."
            icon={Wrench}
          />
        </CardContent>
      </Card>
    </div>
  );
}
