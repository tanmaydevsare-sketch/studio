
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { LiveVideoDialog } from '@/components/live-video-dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Video, Link as LinkIcon, Trash2 } from 'lucide-react';


type UpcomingClass = {
    id: string;
    title: string;
    time: string;
    course?: string;
    provider: 'inbuilt' | 'zoom' | 'gmeet' | 'teams';
    link: string;
}

interface MyScheduleDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    upcomingClasses: UpcomingClass[];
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

export function MyScheduleDialog({ open, onOpenChange, upcomingClasses, onDeleteClass }: MyScheduleDialogProps) {

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-xl">
                 <DialogHeader>
                    <DialogTitle>My Schedule</DialogTitle>
                    <DialogDescription>
                        A list of your upcoming live classes.
                    </DialogDescription>
                </DialogHeader>

                <ScrollArea className="h-[60vh] -mx-6">
                    <div className="px-6 space-y-4">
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
                            <div className="flex items-center gap-2">
                                 {renderJoinButton(item)}
                                <Button variant="ghost" size="icon" onClick={() => onDeleteClass(item.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        ))}
                        {upcomingClasses.length === 0 && (
                            <p className="text-muted-foreground text-center py-4">No upcoming classes scheduled.</p>
                        )}
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}
