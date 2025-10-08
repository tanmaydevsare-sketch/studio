
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Calendar, MessageSquare, LineChart, Users2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const children = [
  { name: 'Alex Johnson', avatar: 'https://picsum.photos/seed/child1/100/100', progress: 78, alert: "Assignment 'CSS Basics' is due tomorrow." },
  { name: 'Mia Garcia', avatar: 'https://picsum.photos/seed/child2/100/100', progress: 85, alert: "New grade posted for 'UX Design Fundamentals'." },
];

export default function ParentDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Parent Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Here's a summary of your children's recent activity.
        </p>
      </div>

       <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Users2 className="h-6 w-6" />
                My Children Overview
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            {children.map(child => (
                <div key={child.name} className="border p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={child.avatar} alt={child.name} />
                            <AvatarFallback>{child.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="font-semibold text-lg">{child.name}</h3>
                            <p className="text-sm text-primary font-medium">{child.alert}</p>
                        </div>
                    </div>
                     <Button asChild variant="outline">
                        <Link href="/parent/progress">
                            View Full Progress <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            ))}
        </CardContent>
       </Card>

      <div className="grid gap-6 md:grid-cols-3">
            <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                        Progress Reports
                        <LineChart className="h-5 w-5 text-muted-foreground" />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">View detailed course progress and grades for each child.</p>
                     <Button asChild variant="secondary">
                        <Link href="/parent/progress">View Progress</Link>
                    </Button>
                </CardContent>
            </Card>
             <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                        Schedule Meetings
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">Request and manage meetings with your children's instructors.</p>
                    <Button asChild variant="secondary">
                        <Link href="/parent/meetings">View Calendar</Link>
                    </Button>
                </CardContent>
            </Card>
             <Card className="hover:shadow-md transition-shadow">
                <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                        Instructor Messages
                        <MessageSquare className="h-5 w-5 text-muted-foreground" />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">Communicate directly with instructors about progress.</p>
                     <Button asChild variant="secondary">
                        <Link href="/parent/messages">Open Inbox</Link>
                    </Button>
                </CardContent>
            </Card>
      </div>
    </div>
  );
}
