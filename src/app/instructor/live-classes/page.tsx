

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, PlusCircle, History, BarChart, Upload, Tv, VideoOff } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import React, { useEffect, useRef, useState } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';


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
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        let stream: MediaStream;

        const getCameraPermission = async () => {
            if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
                setHasCameraPermission(false);
                return;
            }

            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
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
                    description: 'Please enable camera permissions in your browser settings to use this app.',
                });
            }
        };

        if (isOpen) {
          getCameraPermission();
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [isOpen, toast]);


    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
                         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                            <Alert variant="destructive" className="max-w-md">
                                <VideoOff className="h-4 w-4" />
                                <AlertTitle>Camera permission denied</AlertTitle>
                                <AlertDescription>
                                    Please enable camera permissions in your browser settings to use the live video feature.
                                </AlertDescription>
                            </Alert>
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
