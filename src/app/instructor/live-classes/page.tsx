
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, PlusCircle, History, Users, BarChart, Upload, Tv } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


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
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
        <p className="mt-2 text-muted-foreground">
          Schedule, conduct, and manage your live virtual classes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <PlusCircle className="h-6 w-6" />
                    Schedule a New Class
                </CardTitle>
                <CardDescription>Plan a future live session for your students.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button size="lg">Schedule Class</Button>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Tv className="h-6 w-6" />
                   Start an Instant Meeting
                </CardTitle>
                <CardDescription>Launch a spontaneous video call for office hours or Q&A.</CardDescription>
            </CardHeader>
             <CardContent>
                <Dialog>
                    <DialogTrigger asChild>
                       <Button size="lg" variant="secondary">Start Instant Meeting</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0">
                        <DialogHeader className="p-4 border-b">
                            <DialogTitle>Live Classroom</DialogTitle>
                        </DialogHeader>
                        <div className="aspect-video bg-black flex items-center justify-center">
                            <p className="text-white/50">Video Conferencing UI would be here</p>
                        </div>
                    </DialogContent>
                </Dialog>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="h-6 w-6" />
            Upcoming Classes
          </CardTitle>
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
                <Dialog>
                    <DialogTrigger asChild>
                       <Button>Start Class</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0">
                        <DialogHeader className="p-4 border-b">
                            <DialogTitle>{item.title}</DialogTitle>
                        </DialogHeader>
                         <div className="grid grid-cols-3">
                           <div className="col-span-2 aspect-video bg-black flex items-center justify-center">
                                <p className="text-white/50">Main Video Feed</p>
                           </div>
                           <div className="col-span-1 border-l bg-muted/30 p-4">
                                <h4 className="font-semibold mb-2">Controls</h4>
                                <p className="text-sm text-muted-foreground">Chat, Whiteboard, Participant list would be here.</p>
                           </div>
                         </div>
                    </DialogContent>
                </Dialog>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-6 w-6" />
            Past Sessions
          </CardTitle>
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
