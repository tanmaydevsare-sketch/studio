
'use client';

import { useState, useEffect, useRef } from 'react';
import type { Assessment } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Video, VideoOff, ShieldAlert } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface ProctoredExamCreatorProps {
    onExamCreate: (exam: Assessment) => void;
}

export function ProctoredExamCreator({ onExamCreate }: ProctoredExamCreatorProps) {
    const { toast } = useToast();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [tabChanges, setTabChanges] = useState<number>(0);
    const [isExamActive, setIsExamActive] = useState(false);
    const [title, setTitle] = useState('');

     useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden && isExamActive) {
                setTabChanges(prev => prev + 1);
                toast({
                    title: "Tab Change Detected",
                    description: "The student has navigated away from the exam tab.",
                    variant: "destructive"
                })
            }
        };

        if (isExamActive) {
            document.addEventListener('visibilitychange', handleVisibilityChange);
        }

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [isExamActive, toast]);

    useEffect(() => {
        let stream: MediaStream;
        
        const getCameraPermission = async () => {
            if (!isExamActive) {
                if (videoRef.current?.srcObject) {
                    const mediaStream = videoRef.current.srcObject as MediaStream;
                    mediaStream.getTracks().forEach(track => track.stop());
                    videoRef.current.srcObject = null;
                }
                setHasCameraPermission(null);
                return;
            };

            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                toast({
                    variant: 'destructive',
                    title: 'Media Devices Not Supported',
                    description: 'Your browser does not support camera access for proctoring.',
                });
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
                    description: 'Please enable camera permissions in your browser settings to use proctoring.',
                });
            }
        };

        getCameraPermission();
        
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        }

    }, [isExamActive, toast]);

    const handleStartStopExam = () => {
        if(isExamActive) {
            setIsExamActive(false);
        } else {
            setIsExamActive(true);
            setTabChanges(0);
        }
    };
    
    const handleSaveExam = () => {
        if (!title.trim()) {
            toast({
                variant: 'destructive',
                title: 'Title Required',
                description: 'Please enter a title for the exam before saving.',
            });
            return;
        }
        const newExam: Assessment = {
            id: `proctored-exam-${Date.now()}`,
            title: title,
            questions: [], // Placeholder for questions
            proctored: true,
        };
        onExamCreate(newExam);
        toast({
            title: 'Exam Saved',
            description: `Proctored exam "${title}" has been saved to your history.`,
        });
        setTitle('');
    };

    const renderProctoringStatus = () => {
        if (!isExamActive) {
            return <p className="text-sm text-muted-foreground">Proctoring is off. Start the exam to enable camera and detection.</p>
        }
        if (hasCameraPermission === false) {
             return (
                <Alert variant="destructive">
                    <VideoOff className="h-4 w-4" />
                    <AlertTitle>Camera Not Available</AlertTitle>
                    <AlertDescription>
                        Camera access is required for proctoring. Please grant permission and restart the exam.
                    </AlertDescription>
                </Alert>
            );
        }
        return (
            <Alert>
                <Video className="h-4 w-4" />
                <AlertTitle>Proctoring Active</AlertTitle>
                <AlertDescription>
                    The student's webcam feed is being monitored.
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Exam Details</CardTitle>
                        <CardDescription>
                            Set up the title, instructions, and content for your proctored exam.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="exam-title">Exam Title</Label>
                            <Input id="exam-title" placeholder="e.g., Final Exam: Advanced Calculus" value={title} onChange={(e) => setTitle(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="exam-instructions">Instructions for Students</Label>
                            <Textarea id="exam-instructions" placeholder="Explain the rules, duration, and what is expected during the exam." />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Exam Content</CardTitle>
                        <CardDescription>
                            Build the exam questions here. This would use the standard question builder.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-48 border-2 border-dashed rounded-lg flex items-center justify-center">
                            <p className="text-muted-foreground">Question builder UI would go here.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Proctoring Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {renderProctoringStatus()}
                        <div className="relative aspect-video bg-black rounded-lg overflow-hidden border">
                            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                             {!isExamActive || hasCameraPermission === false ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
                                    <VideoOff className="h-10 w-10 text-white/70" />
                                    <p className="text-sm text-white/70 mt-2">{isExamActive ? 'Camera permission required' : 'Proctoring is off'}</p>
                                </div>
                            ) : null}
                        </div>
                         <p className="text-xs text-muted-foreground">
                            This is a preview for the instructor. The actual proctoring session, including AI-based cheating detection, would be active for the student during the exam.
                        </p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Security Alerts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Alert variant={tabChanges > 0 ? "destructive" : "default"}>
                            <ShieldAlert className="h-4 w-4" />
                            <AlertTitle>Tab Change Detection</AlertTitle>
                            <AlertDescription>
                                Detected <span className="font-bold">{tabChanges}</span> attempt(s) to switch tabs.
                            </AlertDescription>
                        </Alert>
                    </CardContent>
                </Card>
                <div className="space-y-2">
                    <Button size="lg" className="w-full" onClick={handleStartStopExam} variant={isExamActive ? 'destructive' : 'default'}>
                        {isExamActive ? 'Stop Proctoring Preview' : 'Start Proctoring Preview'}
                    </Button>
                    <Button size="lg" className="w-full" variant="secondary" onClick={handleSaveExam}>Save Proctored Exam</Button>
                </div>
            </div>
        </div>
    );
}
