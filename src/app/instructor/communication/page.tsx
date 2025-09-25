
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Megaphone, MessageSquare, MessagesSquare, Search, Send, PlusCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const sampleStudents = [
    { name: "Alice Johnson", avatar: "https://picsum.photos/seed/student1/100/100", lastMessage: "Thanks for the feedback!", time: "2h ago", conversation: [{ sender: 'Alice', text: 'Thanks for the feedback!' }] },
    { name: "Bob Williams", avatar: "https://picsum.photos/seed/student2/100/100", lastMessage: "I have a question about...", time: "1d ago", conversation: [{ sender: 'Bob', text: 'I have a question about the box model.' }] },
];

const sampleForums = [
    { id: 'forum-1', title: "Module 2 CSS Questions", course: "Intro to Web Dev", replies: 12, lastPost: "3h ago" },
    { id: 'forum-2', title: "Project Ideas Brainstorm", course: "Advanced JavaScript", replies: 8, lastPost: "Yesterday" }
];

export default function CommunicationPage() {
    const { toast } = useToast();
    const [announcementMessage, setAnnouncementMessage] = useState('');
    const [targetAudience, setTargetAudience] = useState('');
    
    const [forums, setForums] = useState(sampleForums);
    const [isForumDialogOpen, setForumDialogOpen] = useState(false);
    const [newForumTitle, setNewForumTitle] = useState('');
    const [newForumCourse, setNewForumCourse] = useState('');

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
    
    const handleCreateForum = () => {
        if (!newForumTitle.trim() || !newForumCourse) {
            toast({ variant: 'destructive', title: "Please fill out all fields." });
            return;
        }
        const newForum = {
            id: `forum-${Date.now()}`,
            title: newForumTitle,
            course: newForumCourse,
            replies: 0,
            lastPost: 'Just now',
        };
        setForums(prev => [newForum, ...prev]);
        setForumDialogOpen(false);
        setNewForumTitle('');
        setNewForumCourse('');
        toast({ title: "Forum Created!", description: `The "${newForumTitle}" forum is now live.` });
    };

    const handleSendMessage = () => {
        if (!messageInput.trim() || !activeConversation) return;

        const newMessage = { sender: 'You', text: messageInput };
        // This is a simulation. In a real app, you'd update this via a state management library or API call.
        activeConversation.conversation.push(newMessage);

        setMessageInput('');
        toast({ title: "Message Sent" });
    }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          Engage with your students through announcements, messages, and forums.
        </p>
      </div>

       <Tabs defaultValue="announcements" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="announcements">
                <Megaphone className="mr-2 h-4 w-4" />
                Announcements
              </TabsTrigger>
              <TabsTrigger value="messages">
                <MessageSquare className="mr-2 h-4 w-4" />
                Direct Messages
              </TabsTrigger>
               <TabsTrigger value="forums">
                <MessagesSquare className="mr-2 h-4 w-4" />
                Discussion Forums
              </TabsTrigger>
            </TabsList>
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
                                    <SelectItem value="all">All Courses</SelectItem>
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
            <TabsContent value="forums" className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Discussion Forums</CardTitle>
                        <CardDescription>Create and moderate course-specific discussion forums.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-end mb-4">
                            <Dialog open={isForumDialogOpen} onOpenChange={setForumDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Create New Forum</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Create a New Forum</DialogTitle>
                                        <DialogDescription>
                                            Set up a new discussion area for one of your courses.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="forum-title">Forum Title</Label>
                                            <Input id="forum-title" value={newForumTitle} onChange={(e) => setNewForumTitle(e.target.value)} placeholder="e.g., 'Module 3 CSS Questions'" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="forum-course">Course</Label>
                                            <Select onValueChange={setNewForumCourse}>
                                                <SelectTrigger id="forum-course">
                                                    <SelectValue placeholder="Select a course..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Intro to Web Dev">Intro to Web Dev</SelectItem>
                                                    <SelectItem value="Advanced JavaScript">Advanced JavaScript</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setForumDialogOpen(false)}>Cancel</Button>
                                        <Button onClick={handleCreateForum}>Create Forum</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <div className="space-y-3">
                            {forums.map(forum => (
                                <div key={forum.id} className="border rounded-lg p-4 flex justify-between items-center hover:bg-accent/50 cursor-pointer">
                                    <div>
                                        <h4 className="font-semibold">{forum.title}</h4>
                                        <p className="text-sm text-muted-foreground">{forum.course}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm">{forum.replies} replies</p>
                                        <p className="text-xs text-muted-foreground">Last post: {forum.lastPost}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                         {forums.length === 0 && (
                            <div className="text-center py-10 border-dashed border-2 rounded-lg">
                                <p className="text-muted-foreground">No forums created yet.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
    </div>
  );
}
