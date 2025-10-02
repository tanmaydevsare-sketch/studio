
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare, Send, Search, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const sampleUsers = [
    { name: 'Jane Doe', role: 'Instructor', avatar: 'https://picsum.photos/seed/user1/100/100' },
    { name: 'John Smith', role: 'Instructor', avatar: 'https://picsum.photos/seed/user2/100/100' },
    { name: 'Alice Johnson', role: 'Student', avatar: 'https://picsum.photos/seed/user3/100/100' },
];

export default function CommunicationPage() {
  const [activeConversation, setActiveConversation] = React.useState<typeof sampleUsers[0] | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          Send announcements and direct messages to users within your institution.
        </p>
      </div>
      <Tabs defaultValue="announcements">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="messages">Direct Messages</TabsTrigger>
        </TabsList>
        <TabsContent value="announcements" className="mt-6">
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
        </TabsContent>
        <TabsContent value="messages" className="mt-6">
             <Card>
                   <CardHeader>
                       <CardTitle>Direct Messages</CardTitle>
                       <CardDescription>Communicate privately with users in your institution.</CardDescription>
                   </CardHeader>
                   <CardContent>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[60vh]">
                           <div className="md:col-span-1 border-r pr-4 flex flex-col">
                                <div className="relative">
                                     <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                     <Input placeholder="Search users..." className="pl-8" />
                                </div>
                                <ScrollArea className="mt-4 flex-grow">
                                    <div className="space-y-1">
                                        {sampleUsers.map(user => (
                                            <div 
                                                key={user.name} 
                                                className={cn(
                                                    "flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-accent",
                                                    activeConversation?.name === user.name && "bg-accent"
                                                )}
                                                onClick={() => setActiveConversation(user)}
                                            >
                                                <Avatar>
                                                    <AvatarImage src={user.avatar} />
                                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1 truncate">
                                                    <p className="font-semibold text-sm">{user.name}</p>
                                                    <p className="text-xs text-muted-foreground truncate">{user.role}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                           </div>
                           <div className="md:col-span-2 flex flex-col">
                               {activeConversation ? (
                                <div className="flex flex-col h-full border rounded-lg">
                                    <div className="p-3 border-b flex items-center gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={activeConversation.avatar} />
                                            <AvatarFallback>{activeConversation.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <h4 className="font-semibold">{activeConversation.name}</h4>
                                    </div>
                                    <div className="flex-1 p-4 text-center text-muted-foreground flex items-center justify-center">
                                       Conversation placeholder
                                    </div>
                                    <div className="p-2 border-t bg-muted/50">
                                       <div className="relative">
                                            <Input placeholder="Type a message..." />
                                            <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                                                <Send className="h-4 w-4" />
                                            </Button>
                                       </div>
                                    </div>
                                </div>
                               ) : (
                                <div className="flex flex-col h-full border rounded-lg items-center justify-center">
                                   <div className="text-center">
                                       <Users className="h-12 w-12 mx-auto text-muted-foreground" />
                                       <p className="mt-2 text-sm text-center text-muted-foreground">Select a user to start a conversation.</p>
                                   </div>
                               </div>
                               )}
                           </div>
                       </div>
                   </CardContent>
               </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
