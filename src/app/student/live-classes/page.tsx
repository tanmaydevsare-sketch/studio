
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LiveVideoDialog } from '@/components/live-video-dialog';
import { Video, Link as LinkIcon, History, Calendar, Film } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type LiveClass = {
    id: string;
    title: string;
    time: string;
    course?: string;
    provider: 'inbuilt' | 'zoom' | 'gmeet' | 'teams';
    link: string;
}

type PastClass = {
    id: string;
    title: string;
    date: string;
    recordingUrl: string;
}

const upcomingClasses: LiveClass[] = [
    { id: 'class-1', title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development", provider: 'inbuilt', link: '#inbuilt' },
    { id: 'class-2', title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript", provider: 'gmeet', link: 'https://meet.google.com/abc-def-ghi' },
];

const pastClasses: PastClass[] = [
    { id: 'past-1', title: "Intro to Flexbox", date: "Last Monday", recordingUrl: '#' },
    { id: 'past-2', title: "JavaScript Promises", date: "Last Wednesday", recordingUrl: '#' },
];

const renderJoinButton = (item: LiveClass) => {
    const buttonContent = (
        <>
            {item.provider === 'inbuilt' && <Video className="mr-2 h-4 w-4" />}
            {item.provider === 'zoom' && <Image src="https://assets.stickpng.com/images/5e8d82146f8e5a00041a681c.png" alt="Zoom" width={20} height={20} className="mr-2" />}
            {item.provider === 'gmeet' && <Image src="https://fonts.gstatic.com/s/i/productlogos/meet_2020q4/v1/web-96dp/logo_meet_2020q4_color_2x_web_96dp.png" alt="Google Meet" width={20} height={20} className="mr-2" />}
            {item.provider === 'teams' && <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Microsoft_Teams_2018.svg/2048px-Microsoft_Teams_2018.svg.png" alt="MS Teams" width={20} height={20} className="mr-2" />}
            Join Class
        </>
    );

    if (item.provider === 'inbuilt') {
        return (
             <LiveVideoDialog title={item.title}>
                <Button>{buttonContent}</Button>
            </LiveVideoDialog>
        )
    }

    return (
        <Button asChild>
            <Link href={item.link} target="_blank" rel="noopener noreferrer">
                {buttonContent}
            </Link>
        </Button>
    )
}

function LiveClassesPageContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'upcoming';

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
        <p className="mt-2 text-muted-foreground">
          Join your scheduled live classes and review past recordings.
        </p>
      </div>
      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">
                <Calendar className="mr-2 h-4 w-4" />
                Upcoming
            </TabsTrigger>
            <TabsTrigger value="past">
                <History className="mr-2 h-4 w-4" />
                Past Classes
            </TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="mt-6">
            <Card>
                <CardHeader>
                <CardTitle>Upcoming Classes</CardTitle>
                <CardDescription>
                    Your schedule of upcoming live sessions.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {upcomingClasses.map((item) => (
                        <div key={item.id} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-medium">{item.time}</span>
                                    {item.course && <> | <span className="italic">{item.course}</span></>}
                                </p>
                                {item.provider !== 'inbuilt' && (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 mt-1">
                                        <LinkIcon className="h-3 w-3" />
                                        {item.link}
                                    </a>
                                )}
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                                    {renderJoinButton(item)}
                            </div>
                        </div>
                    ))}
                    {upcomingClasses.length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed rounded-lg">
                            <p className="text-muted-foreground">You have no upcoming live classes.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="past" className="mt-6">
             <Card>
                <CardHeader>
                <CardTitle>Past Class Recordings</CardTitle>
                <CardDescription>
                    Review recordings from previous live sessions.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {pastClasses.map((item) => (
                        <div key={item.id} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">
                                    Held on: <span className="font-medium">{item.date}</span>
                                </p>
                            </div>
                            <Button>
                                <Film className="mr-2 h-4 w-4" />
                                View Recording
                            </Button>
                        </div>
                    ))}
                    {pastClasses.length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed rounded-lg">
                            <p className="text-muted-foreground">No past class recordings are available.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


export default function LiveClassesPage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <LiveClassesPageContent />
        </React.Suspense>
    )
}
