
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare, Send, Search, Users, MessagesSquare, Megaphone, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';

const sampleUsers = [
    { name: 'Jane Doe', role: 'Instructor', avatar: 'https://picsum.photos/seed/user1/100/100', conversation: [{ sender: 'Jane', text: "Just a reminder that the Module 2 assignment is due this Friday." }] },
    { name: 'John Smith', role: 'Instructor', avatar: 'https://picsum.photos/seed/user2/100/100', conversation: [{ sender: 'John', text: "Can we schedule a meeting for next week?" }] },
    { name: 'Alice Johnson', role: 'Student', avatar: 'https://picsum.photos/seed/user3/100/100', conversation: [{ sender: 'Alice', text: "I have a question about the final project." }] },
];

const sampleForums = [
    { id: 'forum-1', title: "Module 2 CSS Questions", course: "Intro to Web Dev", replies: 12, lastPost: "3h ago" },
    { id: 'forum-2', title: "Project Ideas Brainstorm", course: "Advanced JavaScript", replies: 8, lastPost: "Yesterday" }
];


export default function CommunicationPage() {
  const [activeConversation, setActiveConversation] = React.useState<typeof sampleUsers[0] | null>(null);
  const [messageInput, setMessageInput] = React.useState('');
  const [isForumDialogOpen, setForumDialogOpen] = React.useState(false);
  const [newForumTitle, setNewForumTitle] = React.useState('');
  const [newForumCourse, setNewForumCourse] = React.useState('');
  const [forums, setForums] = React.useState(sampleForums);
  const { toast } = useToast();

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeConversation) return;

    const newMessage = { sender: 'You', text: messageInput };
    activeConversation.conversation.push(newMessage);

    setMessageInput('');
    toast({ title: "Message Sent" });
  }
  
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

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          Send announcements, direct messages, and manage forums for your institution.
        </p>
      </div>
      <Tabs defaultValue="announcements">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="announcements"><Megaphone className="mr-2 h-4 w-4" />Announcements</TabsTrigger>
            <TabsTrigger value="messages"><MessageSquare className="mr-2 h-4 w-4" />Direct Messages</TabsTrigger>
            <TabsTrigger value="forums"><MessagesSquare className="mr-2 h-4 w-4" />Discussion Forums</TabsTrigger>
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
