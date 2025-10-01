

'use client';

import React, { useState } from 'react';
import type { Assignment } from '@/lib/types';
import { DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { courses } from '@/lib/data';
import { useToast } from './ui/use-toast';

interface AssignmentEditorProps {
    assignment: Assignment | null;
    onSave: (assignment: Assignment) => void;
    onClose: () => void;
}

export function AssignmentEditor({ assignment, onSave, onClose }: AssignmentEditorProps) {
    const isNew = !assignment;
    const [title, setTitle] = useState(assignment?.title || '');
    const [instructions, setInstructions] = useState(''); // Assignments don't have instructions yet, adding for future
    const [courseId, setCourseId] = useState(assignment?.courseId || '');
    
    const [date, setDate] = useState<Date | undefined>(assignment ? new Date(assignment.dueDate) : new Date());
    const [time, setTime] = useState(assignment ? format(new Date(assignment.dueDate), 'HH:mm') : '23:59');

    const [points, setPoints] = useState(assignment?.points || 100);
    const { toast } = useToast();

    const handleSave = () => {
        if (!title || !courseId || !date) {
            toast({
                variant: 'destructive',
                title: 'Missing Fields',
                description: 'Please fill in the title, course, and due date.',
            });
            return;
        }

        const [hours, minutes] = time.split(':');
        const combinedDueDate = new Date(date);
        combinedDueDate.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

        const assignmentToSave: Assignment = {
            id: assignment?.id || `asg-${Date.now()}`,
            title,
            courseId,
            dueDate: combinedDueDate.toISOString(),
            points,
            submissions: assignment?.submissions || [],
        };
        onSave(assignmentToSave);
    }
    
    return (
        <>
            <DialogHeader>
                <DialogTitle>{isNew ? 'Create New Assignment' : 'Edit Assignment'}</DialogTitle>
                <DialogDescription>
                    Fill in the details for your assignment. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={title} onChange={e => setTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="instructions">Instructions (Optional)</Label>
                    <Textarea id="instructions" value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Provide instructions or attach files for your students..." />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                     <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="courseId">Course</Label>
                        <Select value={courseId} onValueChange={setCourseId}>
                            <SelectTrigger id="courseId"><SelectValue placeholder="Select a course..." /></SelectTrigger>
                            <SelectContent>
                                {courses.map(course => <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="points">Points</Label>
                        <Input id="points" type="number" value={points} onChange={e => setPoints(parseInt(e.target.value) || 0)} />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Due Date & Time</Label>
                    <div className="flex gap-2">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn("flex-1 justify-start text-left font-normal", !date && "text-muted-foreground")}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                        <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-[120px]" />
                    </div>
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={onClose}>Cancel</Button>
                <Button onClick={handleSave}><Save className="mr-2 h-4 w-4" /> Save</Button>
            </DialogFooter>
        </>
    )
}
