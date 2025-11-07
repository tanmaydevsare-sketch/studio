
'use client';

import React, { useState } from 'react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LiveVideoDialog } from '@/components/live-video-dialog';
import { Video, PlusCircle, Tv, Calendar as CalendarIcon, Link as LinkIcon, Trash2, History, BarChart, Upload, Calendar } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';


type UpcomingClass = {
    id: string;
    title: string;
    time: string;
    course?: string;
    provider: 'inbuilt' | 'zoom' | 'gmeet' | 'teams';
    link: string;
}

type PastClass = {
    title: string;
    date: string;
};

interface MyScheduleDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    upcomingClasses: UpcomingClass[];
    pastClasses: PastClass[];
    onDeleteClass: (classId: string) => void;
}

const renderJoinButton = (item: UpcomingClass) => {
    const buttonContent = (
        <>
            {item.provider === 'inbuilt' && <Video className="mr-2 h-4 w-4" />}
            {item.provider === 'zoom' && <Image src="https://assets.stickpng.com/images/5e8d82146f8e5a00041a681c.png" alt="Zoom" width={20} height={20} className="mr-2" />}
            {item.provider === 'gmeet' && <Image src="https://fonts.gstatic.com/s/i/productlogos/meet_2020q4/v1/web-96dp/logo_meet_2020q4_color_2x_web_96dp.png" alt="Google Meet" width={20} height={20} className="mr-2" />}
            {item.provider === 'teams' && <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Microsoft_Teams_2018.svg/2048px-Microsoft_Teams_2018.svg.png" alt="MS Teams" width={20} height={20} className="mr-2" />}
            Join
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

export function MyScheduleDialog({ open, onOpenChange, upcomingClasses, pastClasses, onDeleteClass }: MyScheduleDialogProps) {
    const { toast } = useToast();

    const handleSimulatedAction = (action: string) => {
        toast({
            title: "Action Triggered",
            description: `This would ${action}. This is a placeholder for now.`,
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                 <DialogHeader>
                    <DialogTitle>My Schedule</DialogTitle>
                    <DialogDescription>
                        Review your upcoming and past live classes.
                    </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="upcoming" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="upcoming">
                        <Calendar className="mr-2 h-4 w-4" />
                        Upcoming
                      </TabsTrigger>
                      <TabsTrigger value="past">
                        <History className="mr-2 h-4 w-4" />
                        Past
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="upcoming" className="mt-4">
                        <ScrollArea className="h-[50vh] pr-4 -mr-4">
                            <div className="space-y-4">
                                {upcomingClasses.map((item) => (
                                <div key={item.id} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div>
                                        <h3 className="font-semibold text-lg">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground">
                                            <span className="font-medium">{item.time}</span>
                                            {item.course && <> | <span className="italic">{item.course}</span></>}
                                        </p>
                                        {item.provider !== 'inbuilt' && (
                                            <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 hover:underline flex items-center gap-1 mt-1">
                                                <LinkIcon className="h-3 w-3" />
                                                {item.link}
                                            </a>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                         {renderJoinButton(item)}
                                        <Button variant="ghost" size="icon" onClick={() => onDeleteClass(item.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                ))}
                                {upcomingClasses.length === 0 && (
                                    <p className="text-muted-foreground text-center py-10">No upcoming classes scheduled.</p>
                                )}
                            </div>
                        </ScrollArea>
                    </TabsContent>
                    <TabsContent value="past" className="mt-4">
                        <ScrollArea className="h-[50vh] pr-4 -mr-4">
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
                                        <Button variant="outline" size="sm" onClick={() => handleSimulatedAction('view analytics for this session')}><BarChart className="mr-2 h-4 w-4" />Analytics</Button>
                                        <Button variant="outline" size="sm" onClick={() => handleSimulatedAction('manage the recording')}><Upload className="mr-2 h-4 w-4" />Recording</Button>
                                    </div>
                                </div>
                                ))}
                                 {pastClasses.length === 0 && (
                                    <p className="text-muted-foreground text-center py-10">No past sessions found.</p>
                                )}
                            </div>
                        </ScrollArea>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
}
