
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { addDays, format, isSameDay } from 'date-fns';
import { Video, Edit, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const today = new Date();

const scheduleEvents = [
  { date: addDays(today, 1), type: 'class', title: 'Live Class: Advanced CSS Grid', time: '10:00 AM', course: 'Web Development' },
  { date: addDays(today, 2), type: 'deadline', title: 'Quiz: CSS Fundamentals', time: '11:59 PM', course: 'Web Development' },
  { date: addDays(today, 4), type: 'class', title: 'Live Class: React Hooks Deep Dive', time: '2:00 PM', course: 'Advanced JavaScript' },
  { date: addDays(today, 5), type: 'deadline', title: 'Promise Chain Exercise', time: '11:59 PM', course: 'Advanced JavaScript' },
];

export default function MySchedulePage() {
  const [date, setDate] = useState<Date | undefined>(today);

  const selectedDayEvents = date ? scheduleEvents.filter(event => isSameDay(event.date, date)) : [];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Schedule</h2>
        <p className="mt-2 text-muted-foreground">
          View your weekly course deadlines and live class schedule.
        </p>
      </div>

      <Card>
        <div className="grid grid-cols-1 lg:grid-cols-3">
           <div className="col-span-1 lg:col-span-2 p-4 border-b lg:border-b-0 lg:border-r">
                <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="p-0"
                    modifiers={{
                        hasEvent: scheduleEvents.map(event => event.date),
                    }}
                    modifiersClassNames={{
                        hasEvent: 'bg-primary/20 rounded-full',
                    }}
                />
            </div>
            <div className="col-span-1">
                <CardHeader>
                    <CardTitle>
                        {date ? format(date, 'EEEE, LLLL d') : 'Select a date'}
                    </CardTitle>
                    <CardDescription>
                        {selectedDayEvents.length} event(s) scheduled.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-72">
                         <div className="space-y-4">
                            {selectedDayEvents.length > 0 ? selectedDayEvents.map((event, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="flex-shrink-0 mt-1">
                                        {event.type === 'class' ? <Video className="h-5 w-5 text-primary" /> : <Edit className="h-5 w-5 text-destructive" />}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{event.title}</p>
                                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                                            <Clock className="h-4 w-4"/>
                                            {event.time}
                                        </p>
                                        <Badge variant="secondary" className="mt-1">{event.course}</Badge>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-muted-foreground text-center pt-10">No events for this day.</p>
                            )}
                         </div>
                    </ScrollArea>
                </CardContent>
            </div>
        </div>
      </Card>
    </div>
  );
}
