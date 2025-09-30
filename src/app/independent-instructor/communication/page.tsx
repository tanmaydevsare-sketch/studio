
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Megaphone, MessageSquare, Search, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const sampleStudents = [
    { name: "Alice Johnson", avatar: "https://picsum.photos/seed/student1/100/100", lastMessage: "Thanks for the feedback!", time: "2h ago", conversation: [{ sender: 'Alice', text: 'Thanks for the feedback!' }] },
    { name: "Bob Williams", avatar: "https://picsum.photos/seed/student2/100/100", lastMessage: "I have a question about...", time: "1d ago", conversation: [{ sender: 'Bob', text: 'I have a question about the box model.' }] },
];

export default function CommunicationPage() {
    const { toast } = useToast();
    const [announcementMessage, setAnnouncementMessage] = useState('');
    const [targetAudience, setTargetAudience] = useState('');

    const [activeConversation, setActiveConversation] = useState<typeof sampleStudents[0] | null>(null);
    const [messageInput, setMessageInput] = useState('');

    const handlePostAnnouncement = () => {
        if (!announcementMessage.trim() || !targetAudience) {
            toast({
                variant: 'destructive',
                title: "Incomplete Announcement",
                description: "Please select an audience and write a message.",
            });
            return;
        }
        toast({
            title: "Announcement Posted!",
            description: "Your message has been sent to the selected students.",
        });
        setAnnouncementMessage('');
        setTargetAudience('');
    };

    const handleSendMessage = () => {
        if (!messageInput.trim() || !activeConversation) return;

        const newMessage = { sender: 'You', text: messageInput };
        activeConversation.conversation.push(newMessage);

        setMessageInput('');
        toast({ title: "Message Sent" });
    }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          Engage with your students through announcements and direct messages.
        </p>
      </div>

       <Tabs defaultValue="messages" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="messages">
                <MessageSquare className="mr-2 h-4 w-4" />
                Direct Messages
              </TabsTrigger>
              <TabsTrigger value="announcements">
                <Megaphone className="mr-2 h-4 w-4" />
                Announcements
              </TabsTrigger>
            </TabsList>
             <TabsContent value="messages" className="mt-6">
               <Card>
                   <CardHeader>
                       <CardTitle>Direct Messages</CardTitle>
                       <CardDescription>Communicate privately with your students.</CardDescription>
                   </CardHeader>
                   <CardContent>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[60vh]">
                           <div className="md:col-span-1 border-r pr-4 flex flex-col">
                                <div className="relative">
                                     <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                     <Input placeholder="Search students..." className="pl-8" />
                                </div>
                                <ScrollArea className="mt-4 flex-grow">
                                    <div className="space-y-1">
                                        {sampleStudents.map(student => (
                                            <div 
                                                key={student.name} 
                                                className={cn(
                                                    "flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-accent",
                                                    activeConversation?.name === student.name && "bg-accent"
                                                )}
                                                onClick={() => setActiveConversation(student)}
                                            >
                                                <Avatar>
                                                    <AvatarImage src={student.avatar} />
                                                    <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1 truncate">
                                                    <p className="font-semibold text-sm">{student.name}</p>
                                                    <p className="text-xs text-muted-foreground truncate">{student.lastMessage}</p>
                                                </div>
                                                <span className="text-xs text-muted-foreground">{student.time}</span>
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
                                    <ScrollArea className="flex-1 p-4">
                                        <div className="space-y-4">
                                            {activeConversation.conversation.map((msg, index) => (
                                                <div key={index} className={cn("flex items-end gap-2", msg.sender === 'You' ? "justify-end" : "justify-start")}>
                                                    {msg.sender !== 'You' && <Avatar className="h-6 w-6"><AvatarImage src={activeConversation.avatar} /></Avatar>}
                                                    <div className={cn("rounded-lg px-3 py-2 max-w-xs", msg.sender === 'You' ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                                        {msg.text}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </ScrollArea>
                                    <div className="p-2 border-t bg-muted/50">
                                       <div className="relative">
                                            <Input 
                                                placeholder="Type a message..."
                                                value={messageInput}
                                                onChange={(e) => setMessageInput(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                            />
                                            <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8" onClick={handleSendMessage}>
                                                <Send className="h-4 w-4" />
                                            </Button>
                                       </div>
                                    </div>
                                </div>
                               ) : (
                                <div className="flex flex-col h-full border rounded-lg items-center justify-center">
                                   <div className="text-center">
                                       <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground" />
                                       <p className="mt-2 text-sm text-center text-muted-foreground">Select a conversation to view messages.</p>
                                   </div>
                               </div>
                               )}
                           </div>
                       </div>
                   </CardContent>
               </Card>
            </TabsContent>
            <TabsContent value="announcements" className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Create an Announcement</CardTitle>
                        <CardDescription>Broadcast a message to students in a specific course or all of your courses.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <Label htmlFor="course-select">Target Audience</Label>
                            <Select value={targetAudience} onValueChange={setTargetAudience}>
                                <SelectTrigger id="course-select">
                                    <SelectValue placeholder="Select course..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Students</SelectItem>
                                    <SelectItem value="web-dev">Intro to Web Dev</SelectItem>
                                    <SelectItem value="js">Advanced JavaScript</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="announcement-message">Message</Label>
                            <Textarea 
                                id="announcement-message" 
                                placeholder="Type your announcement here..." 
                                className="min-h-[150px]"
                                value={announcementMessage}
                                onChange={(e) => setAnnouncementMessage(e.target.value)}
                            />
                        </div>
                        <Button size="lg" onClick={handlePostAnnouncement}>Post Announcement</Button>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
    </div>
  );
}
