
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Video, VideoOff, ScreenShare, PhoneOff, Users } from 'lucide-react';
import { VideoFeed } from './video-feed';

export function VideoConferenceRoom() {
    
    return (
        <div className="w-full h-full bg-black text-white flex flex-col">
            <div className="flex-1 grid grid-cols-4 gap-2 p-2">
                
                {/* Main Speaker View */}
                <div className="col-span-4 lg:col-span-3 rounded-lg overflow-hidden relative">
                    <VideoFeed className="w-full h-full" />
                    <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded-md text-sm">
                        Jane Doe (Instructor)
                    </div>
                </div>

                {/* Participant Grid */}
                <div className="hidden lg:flex flex-col gap-2">
                    <div className="bg-muted/20 rounded-lg flex items-center justify-center flex-1 relative overflow-hidden">
                        <Users className="h-12 w-12 text-muted-foreground" />
                         <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded-md text-sm">
                            Student View
                        </div>
                    </div>
                     <div className="bg-muted/20 rounded-lg flex items-center justify-center flex-1 relative overflow-hidden">
                         <Users className="h-12 w-12 text-muted-foreground" />
                          <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded-md text-sm">
                            Student View
                        </div>
                    </div>
                </div>

            </div>

            {/* Controls */}
            <div className="flex-shrink-0 p-4 flex justify-center items-center">
                 <div className="flex items-center justify-center gap-2 md:gap-4 p-3 bg-gray-800/50 backdrop-blur-sm rounded-full">
                    <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-gray-700/80 hover:bg-gray-600">
                        <Mic className="h-6 w-6 text-white" />
                    </Button>
                     <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-gray-700/80 hover:bg-gray-600">
                        <Video className="h-6 w-6 text-white" />
                    </Button>
                     <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-gray-700/80 hover:bg-gray-600">
                        <ScreenShare className="h-6 w-6 text-white" />
                    </Button>
                    <Button variant="destructive" size="icon" className="h-12 w-12 rounded-full mx-4">
                        <PhoneOff className="h-6 w-6 text-white" />
                    </Button>
                 </div>
            </div>
        </div>
    );
}
