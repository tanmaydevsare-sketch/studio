
'use client';

import React, { useState } from 'react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LiveVideoDialog } from '@/components/live-video-dialog';
import { MyScheduleDialog } from './my-schedule-dialog';
import { Video, PlusCircle, Tv, Calendar as CalendarIcon, Link as LinkIcon, Trash2 } from 'lucide-react';


const initialUpcomingClasses = [
    { id: 'class-1', title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development", provider: 'zoom' as const, link: 'https://zoom.us/j/1234567890' },
    { id: 'class-2', title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript", provider: 'gmeet' as const, link: 'https://meet.google.com/abc-def-ghi' },
];

const initialPastClasses = [
    { title: "Intro to Flexbox", date: "Last Monday" },
    { title: "JavaScript Promises", date: "Last Wednesday" },
]

function ScheduleClassDialog({ open, onOpenChange, onSchedule }: { open: boolean, onOpenChange: (open:boolean) => void, onSchedule: (newClass: any) => void }) {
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
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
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
                                    <CalendarIcon className="mr-2 h-4 w-4" />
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
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSubmit}>Schedule</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export function LiveClassActions() {
    const [isScheduleOpen, setScheduleOpen] = useState(false);
    const [isScheduleViewOpen, setScheduleViewOpen] = useState(false);
    const [upcomingClasses, setUpcomingClasses] = useState(initialUpcomingClasses);
    const [pastClasses, setPastClasses] = useState(initialPastClasses);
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


    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Video className="h-5 w-5" />
                        <span className="sr-only">Live Classes</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setScheduleOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Schedule a class
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <LiveVideoDialog title="Instant Meeting">
                            <div className='flex items-center w-full'>
                                <Tv className="mr-2 h-4 w-4" />
                                Start an instant meeting
                            </div>
                         </LiveVideoDialog>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setScheduleViewOpen(true)}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        My Schedule
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <ScheduleClassDialog 
                open={isScheduleOpen}
                onOpenChange={setScheduleOpen}
                onSchedule={handleScheduleClass}
            />
            <MyScheduleDialog
                open={isScheduleViewOpen}
                onOpenChange={setScheduleViewOpen}
                upcomingClasses={upcomingClasses}
                pastClasses={pastClasses}
                onDeleteClass={handleDeleteClass}
            />
        </>
    );
}
