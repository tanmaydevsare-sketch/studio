

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, PlusCircle, History, BarChart, Upload, Tv } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LiveVideoDialog } from '@/components/live-video-dialog';


const upcomingClasses = [
    { title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const pastClasses = [
    { title: "Intro to Flexbox", date: "Last Monday" },
    { title: "JavaScript Promises", date: "Last Wednesday" },
]

export default function LiveClassesPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
        </div>
        <div className="flex gap-2">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Schedule Class
            </Button>
            <LiveVideoDialog title="Instant Meeting">
                <Button variant="secondary">
                    <Tv className="mr-2 h-4 w-4" />
                    Start Instant Meeting
                </Button>
            </LiveVideoDialog>
        </div>
      </div>
      
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">
                <Video className="mr-2 h-4 w-4" />
                Upcoming Classes
            </TabsTrigger>
            <TabsTrigger value="past">
                <History className="mr-2 h-4 w-4" />
                Past Sessions
            </TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="mt-6">
            <Card>
                <CardHeader>
                <CardTitle>Upcoming Classes</CardTitle>
                <CardDescription>
                    Your schedule of upcoming live events.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <div className="space-y-4">
                    {upcomingClasses.map((item, i) => (
                    <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">
                            <span className="font-medium">{item.time}</span> | <span className="italic">{item.course}</span>
                        </p>
                        </div>
                        <LiveVideoDialog title={item.title}>
                        <Button>Start Class</Button>
                        </LiveVideoDialog>
                    </div>
                    ))}
                    {upcomingClasses.length === 0 && (
                        <p className="text-muted-foreground text-center py-4">No upcoming classes scheduled.</p>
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
                            <Button variant="outline"><BarChart className="mr-2 h-4 w-4" />View Analytics</Button>
                            <Button variant="outline"><Upload className="mr-2 h-4 w-4" />Manage Recording</Button>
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
