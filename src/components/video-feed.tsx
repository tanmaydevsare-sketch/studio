
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { VideoOff, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoFeedProps {
    className?: string;
}

export function VideoFeed({ className }: VideoFeedProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        let stream: MediaStream | null = null;

        const getCameraPermission = async () => {
            if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
                setHasCameraPermission(false);
                return;
            }

            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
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
                    description: 'Please enable camera permissions in your browser settings to use this feature.',
                });
            }
        };

        getCameraPermission();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (videoRef.current) {
                videoRef.current.srcObject = null;
            }
        };
    }, [toast]);

    return (
        <div className={cn("relative w-full h-full bg-black flex items-center justify-center overflow-hidden", className)}>
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            
            {hasCameraPermission === null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                    <Loader2 className="h-8 w-8 animate-spin mb-4" />
                    <p>Requesting camera access...</p>
                </div>
            )}
            
            {hasCameraPermission === false && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-4">
                    <Alert variant="destructive" className="max-w-md">
                        <VideoOff className="h-4 w-4" />
                        <AlertTitle>Camera permission denied</AlertTitle>
                        <AlertDescription>
                            Please enable camera and microphone permissions in your browser settings to use the live video feature.
                        </AlertDescription>
                    </Alert>
                </div>
            )}
        </div>
    );
}
