
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, PlusCircle, Video } from 'lucide-react';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { addDays, format, isSameDay } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const today = new Date();

const meetings = [
  { date: addDays(today, 3), time: '2:00 PM', instructor: 'Jane Doe', subject: 'Discuss Alex\'s progress', status: 'Confirmed' },
  { date: addDays(today, 10), time: '11:00 AM', instructor: 'John Smith', subject: 'Follow-up on Mia\'s project', status: 'Pending' },
];

export default function MeetingsPage() {
  const [date, setDate] = useState<Date | undefined>(today);
  const [isRequestMeetingOpen, setRequestMeetingOpen] = useState(false);

  const selectedDayMeetings = date ? meetings.filter(event => isSameDay(event.date, date)) : [];
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Meetings</h2>
        <p className="mt-2 text-muted-foreground">
          Schedule and view meetings with your children's instructors.
        </p>
      </div>
       <Card>
          <CardHeader className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="h-6 w-6" />
                    Parent-Teacher Meetings
                </CardTitle>
                <CardDescription>
                    Your schedule of upcoming and past meetings.
                </CardDescription>
              </div>
               <Dialog open={isRequestMeetingOpen} onOpenChange={setRequestMeetingOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" /> Request Meeting
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                      <DialogHeader>
                          <DialogTitle>Request a New Meeting</DialogTitle>
                          <DialogDescription>
                              Send a meeting request to one of your child's instructors.
                          </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="child-select">Regarding Child</Label>
                                <Select>
                                    <SelectTrigger id="child-select"><SelectValue placeholder="Select child..." /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="alex">Alex Johnson</SelectItem>
                                        <SelectItem value="mia">Mia Garcia</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                           <div className="space-y-2">
                                <Label htmlFor="instructor-select">Instructor</Label>
                                <Select>
                                    <SelectTrigger id="instructor-select"><SelectValue placeholder="Select instructor..." /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="jane-doe">Jane Doe (Intro to Web Dev)</SelectItem>
                                        <SelectItem value="john-smith">John Smith (Advanced JavaScript)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="meeting-subject">Subject</Label>
                                <Textarea id="meeting-subject" placeholder="What would you like to discuss?" />
                            </div>
                      </div>
                      <DialogFooter>
                          <Button variant="outline" onClick={() => setRequestMeetingOpen(false)}>Cancel</Button>
                          <Button onClick={() => setRequestMeetingOpen(false)}>Send Request</Button>
                      </DialogFooter>
                  </DialogContent>
              </Dialog>
           </CardHeader>
           <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1 flex justify-center">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    modifiers={{ hasMeeting: meetings.map(m => m.date) }}
                    modifiersClassNames={{ hasMeeting: 'bg-primary/20' }}
                   />
              </div>
              <div className="md:col-span-2">
                 <h3 className="text-lg font-semibold mb-4">
                    Schedule for {date ? format(date, 'PPP') : 'today'}
                </h3>
                 <div className="space-y-4">
                    {selectedDayMeetings.length > 0 ? selectedDayMeetings.map((meeting, i) => (
                         <div key={i} className="border p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{meeting.time} with {meeting.instructor}</p>
                                <p className="text-sm text-muted-foreground">{meeting.subject}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge variant={meeting.status === 'Confirmed' ? 'default' : 'secondary'}>
                                    {meeting.status}
                                </Badge>
                                <Button variant="outline" size="sm" disabled={meeting.status !== 'Confirmed'}>
                                    <Video className="mr-2 h-4 w-4" /> Join
                                </Button>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-10 border-dashed border-2 rounded-lg">
                            <p className="text-muted-foreground">No meetings scheduled for this day.</p>
                        </div>
                    )}
                 </div>
              </div>
           </CardContent>
       </Card>
    </div>
  );
}
