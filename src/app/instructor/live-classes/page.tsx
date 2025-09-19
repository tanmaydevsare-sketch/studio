
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, PlusCircle, History, BarChart, Upload, Tv, VideoOff, AlertCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import React, { useEffect, useRef, useState } from 'react';
import { useToast } from '@/components/ui/use-toast';


const upcomingClasses = [
    { title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const pastClasses = [
    { title: "Intro to Flexbox", date: "Last Monday" },
    { title: "JavaScript Promises", date: "Last Wednesday" },
]

function LiveVideoDialog({ children, title }: { children: React.ReactNode, title: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const getCameraPermission = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                setHasCameraPermission(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                toast({
                    variant: 'destructive',
                    title: 'Camera Access Denied',
                    description: 'Please enable camera permissions in your browser settings.',
                });
            }
        };

        getCameraPermission();
        
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [toast]);

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0">
                <DialogHeader className="p-4 border-b">
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                <div className="aspect-video bg-black flex items-center justify-center relative">
                    <video ref={videoRef} className="w-full h-full" autoPlay muted playsInline />
                    {hasCameraPermission === false && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white">
                            <VideoOff className="h-10 w-10 mb-2" />
                            <p>Camera permission denied.</p>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}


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
                <LiveVideoDialog title="Instant Meeting">
                    <Button size="lg" variant="secondary">Start Instant Meeting</Button>
                </LiveVideoDialog>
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
                <LiveVideoDialog title={item.title}>
                   <Button>Start Class</Button>
                </LiveVideoDialog>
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
