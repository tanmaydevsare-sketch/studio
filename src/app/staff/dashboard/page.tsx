
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { QuickLink } from '@/components/quick-link';
import { UserCheck, Folder, Wrench, Users, UserPlus, BookUp, Ticket, Book, LifeBuoy } from 'lucide-react';
import Link from 'next/link';

const recentActivities = [
    { text: "Alice Johnson was enrolled in 'Intro to Web Dev'.", time: "2 hours ago" },
    { text: "New student 'Charlie Brown' was added to the directory.", time: "Yesterday" },
    { text: "Bob Williams was unenrolled from 'UX Design Fundamentals'.", time: "2 days ago" },
];

export default function StaffDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Staff Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Access your administrative tools from here.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1,250</div>
                    <p className="text-xs text-muted-foreground">in the institution</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Students (Month)</CardTitle>
                    <UserPlus className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+52</div>
                    <p className="text-xs text-muted-foreground">in the last 30 days</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Recent Enrollments</CardTitle>
                    <BookUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+120</div>
                    <p className="text-xs text-muted-foreground">in the last 7 days</p>
                </CardContent>
            </Card>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Quick Access</CardTitle>
                        <CardDescription>Jump to your primary responsibilities.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                            href="/support/tickets"
                            title="Create Support Ticket"
                            description="Open a ticket for a technical issue."
                            icon={Ticket}
                        />
                        <QuickLink
                            href="/support/knowledge-base"
                            title="View Knowledge Base"
                            description="Find articles and tutorials."
                            icon={Book}
                        />
                         <QuickLink
                            href="mailto:it-support@institution.com"
                            title="Contact IT"
                            description="Email the central IT department."
                            icon={LifeBuoy}
                        />
                    </CardContent>
                </Card>
           </div>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>A log of recent administrative actions.</CardDescription>
                </CardHeader>
                <CardContent>
                     <ul className="space-y-4">
                        {recentActivities.map((activity, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <div className="mt-1 flex-shrink-0 h-2.5 w-2.5 rounded-full bg-primary" />
                                <div>
                                    <p className="text-sm">{activity.text}</p>
                                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
       </div>
    </div>
  );
}
