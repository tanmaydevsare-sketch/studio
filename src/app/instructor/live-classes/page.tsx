

'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, PlusCircle, History, BarChart, Upload, Tv, Calendar, Link as LinkIcon, Trash2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LiveVideoDialog } from '@/components/live-video-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useToast } from '@/components/ui/use-toast';
import Link from 'next/link';


const initialUpcomingClasses = [
    { id: 'class-1', title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development", provider: 'zoom', link: 'https://zoom.us/j/1234567890' },
    { id: 'class-2', title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript", provider: 'gmeet', link: 'https://meet.google.com/abc-def-ghi' },
];

const pastClasses = [
    { title: "Intro to Flexbox", date: "Last Monday" },
    { title: "JavaScript Promises", date: "Last Wednesday" },
]

function ScheduleClassDialog({ onSchedule }: { onSchedule: (newClass: any) => void }) {
    const [title, setTitle] = useState('');
    const [course, setCourse] = useState('');
    const [date, setDate] = useState<Date>();
    const [time, setTime] = useState('10:00');
    const [provider, setProvider] = useState('');
    const [link, setLink] = useState('');
    const { toast } = useToast();
    
    const handleSubmit = () => {
        if (!title || !date || !provider || (provider !== 'inbuilt' && !link)) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please fill out all required fields to schedule the class.',
            });
            return;
        }
        
        const formattedTime = new Date(`1970-01-01T${time}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'});
        
        onSchedule({
            id: `class-${Date.now()}`,
            title,
            course,
            time: `${format(date, 'PPP')} at ${formattedTime}`,
            provider,
            link: provider === 'inbuilt' ? `#inbuilt-${Date.now()}` : link,
        });

        // Reset form
        setTitle('');
        setCourse('');
        setDate(undefined);
        setTime('10:00');
        setProvider('');
        setLink('');
    };

    return (
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
                <DialogTitle>Schedule a New Live Class</DialogTitle>
                <DialogDescription>
                    Fill in the details for your new live session.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">Title</Label>
                    <Input id="title" value={title} onChange={e => setTitle(e.target.value)} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="course" className="text-right">Course</Label>
                     <Select onValueChange={setCourse} value={course}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select a course (optional)" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Web Development">Web Development</SelectItem>
                            <SelectItem value="Advanced JavaScript">Advanced JavaScript</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">Date & Time</Label>
                    <div className="col-span-3 flex gap-2">
                         <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-2/3 justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                                )}
                            >
                                <Calendar className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <CalendarComponent mode="single" selected={date} onSelect={setDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                        <Input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-1/3"/>
                    </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="provider" className="text-right">Provider</Label>
                    <Select onValueChange={setProvider} value={provider}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select provider" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="inbuilt">Video Calling</SelectItem>
                            <SelectItem value="zoom">Zoom</SelectItem>
                            <SelectItem value="gmeet">Google Meet</SelectItem>
                            <SelectItem value="teams">Microsoft Teams</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                {provider && provider !== 'inbuilt' && (
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="link" className="text-right">Meeting Link</Label>
                        <Input id="link" value={link} onChange={e => setLink(e.target.value)} className="col-span-3" placeholder="https://..."/>
                    </div>
                )}
            </div>
            <DialogFooter>
                <DialogTrigger asChild>
                    <Button onClick={handleSubmit}>Schedule</Button>
                </DialogTrigger>
            </DialogFooter>
        </DialogContent>
    )
}


export default function LiveClassesPage() {
    const [isScheduleOpen, setScheduleOpen] = useState(false);
    const [upcomingClasses, setUpcomingClasses] = useState(initialUpcomingClasses);
    const { toast } = useToast();

    const handleScheduleClass = (newClass: any) => {
        setUpcomingClasses(prev => [newClass, ...prev].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()));
        setScheduleOpen(false);
        toast({
            title: "Class Scheduled!",
            description: `"${newClass.title}" has been added to your schedule.`,
        });
    }
    
    const handleDeleteClass = (classId: string) => {
        setUpcomingClasses(prev => prev.filter(c => c.id !== classId));
        toast({
            title: "Class Canceled",
            description: "The live class has been removed from the schedule.",
        });
    }

    const handleSimulatedAction = (action: string) => {
        toast({
            title: "Action Triggered",
            description: `This would ${action}. This is a placeholder for now.`,
        });
    }

    const renderJoinButton = (item: typeof upcomingClasses[0]) => {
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

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
        </div>
        <div className="flex gap-2">
            <Dialog open={isScheduleOpen} onOpenChange={setScheduleOpen}>
                <DialogTrigger asChild>
                     <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Schedule Class
                    </Button>
                </DialogTrigger>
                <ScheduleClassDialog onSchedule={handleScheduleClass} />
            </Dialog>
           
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
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteClass(item.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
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
                            <Button variant="outline" onClick={() => handleSimulatedAction('view analytics for this session')}><BarChart className="mr-2 h-4 w-4" />View Analytics</Button>
                            <Button variant="outline" onClick={() => handleSimulatedAction('manage the recording')}><Upload className="mr-2 h-4 w-4" />Manage Recording</Button>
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

    