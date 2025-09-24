
'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { VideoConferenceRoom } from './video-conference-room';
import { Button } from './ui/button';


export function LiveVideoDialog({ children, title }: { children: React.ReactNode, title: string }) {
    
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-0 gap-0">
                <DialogHeader className="p-4 border-b">
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                <div className="flex-grow min-h-0">
                    <VideoConferenceRoom />
                </div>
                 <DialogFooter className="p-2 border-t">
                    <DialogTrigger asChild>
                        <Button variant="outline">Close</Button>
                    </DialogTrigger>
                 </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
