
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, History, BarChart, Upload } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { LiveClassActions } from '@/components/live-class-actions';

const upcomingClasses = [
    { id: 'class-1', title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { id: 'class-2', title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const pastClasses = [
    { title: "Intro to Flexbox", date: "Last Monday" },
    { title: "JavaScript Promises", date: "Last Wednesday" },
]

export default function LiveClassesPage() {
    const { toast } = useToast();

    const handleSimulatedAction = (action: string) => {
        toast({
            title: "Action Triggered",
            description: `This would ${action}. This is a placeholder for now.`,
        });
    }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
           <p className="mt-2 text-muted-foreground">
              Schedule new sessions, and review your past sessions and manage recordings.
            </p>
        </div>
        <div className="flex gap-2">
            <LiveClassActions />
        </div>
      </div>
      
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">
                <Video className="mr-2 h-4 w-4" />
                Upcoming Sessions
            </TabsTrigger>
            <TabsTrigger value="past">
                <History className="mr-2 h-4 w-4" />
                Past Sessions
            </TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Sessions</CardTitle>
                    <CardDescription>
                        Your scheduled live classes. You can start them from here.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {upcomingClasses.map((item, i) => (
                        <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                            <h3 className="font-semibold text-lg">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">
                                {item.time} | <span className="italic">{item.course}</span>
                            </p>
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                <Button onClick={() => handleSimulatedAction('start this class')}><Video className="mr-2 h-4 w-4" />Start Class</Button>
                            </div>
                        </div>
                        ))}
                        {upcomingClasses.length === 0 && (
                            <p className="text-muted-foreground text-center py-4">No upcoming sessions scheduled.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="past" className="mt-6">
            <Card>
                <CardHeader>
                <CardTitle>Past Sessions</CardTitle>
                <CardDescription>
                    Manage recordings and view analytics for completed classes.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <div className="space-y-4">
                    {pastClasses.map((item, i) => (
                    <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">
                            Completed: {item.date}
                        </p>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            <Button variant="outline" onClick={() => handleSimulatedAction('view analytics for this session')}><BarChart className="mr-2 h-4 w-4" />View Analytics</Button>
                            <Button variant="outline" onClick={() => handleSimulatedAction('manage the recording')}><Upload className="mr-2 h-4 w-4" />Manage Recording</Button>
                        </div>
                    </div>
                    ))}
                     {pastClasses.length === 0 && (
                        <p className="text-muted-foreground text-center py-4">No past sessions found.</p>
                    )}
                </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>

    </div>
  );
}
