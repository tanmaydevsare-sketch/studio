
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

export default function CommunicationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          Send announcements and messages to users within your institution.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            Create Announcement
          </CardTitle>
          <CardDescription>Broadcast a message to a specific group of users.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 max-w-2xl">
            <div className="space-y-2">
                <Label htmlFor="audience">Target Audience</Label>
                <Select>
                    <SelectTrigger id="audience">
                        <SelectValue placeholder="Select an audience..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="instructors">All Instructors</SelectItem>
                        <SelectItem value="students">All Students</SelectItem>
                        <SelectItem value="course-specific">Students in a specific course</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="e.g., Upcoming Maintenance" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Type your announcement here..." className="min-h-[180px]" />
            </div>
            <Button size="lg">
                <Send className="mr-2 h-4 w-4" /> Send Announcement
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
