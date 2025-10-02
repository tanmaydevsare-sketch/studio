
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, Send, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/components/ui/use-toast';

const sampleInstructors = [
    { name: 'Jane Doe', course: 'Intro to Web Dev (Alex)', avatar: 'https://picsum.photos/seed/user1/100/100', conversation: [{ sender: 'Jane', text: "Just a reminder that Alex's assignment is due this Friday." }] },
    { name: 'John Smith', course: 'Advanced JavaScript (Mia)', avatar: 'https://picsum.photos/seed/user2/100/100', conversation: [{ sender: 'John', text: "Can we schedule a meeting for next week to discuss Mia's progress?" }] },
];


export default function MessagesPage() {
  const [activeConversation, setActiveConversation] = React.useState<typeof sampleInstructors[0] | null>(null);
  const [messageInput, setMessageInput] = React.useState('');
  const { toast } = useToast();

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
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Messages</h2>
        <p className="mt-2 text-muted-foreground">
          Communicate with your children's instructors.
        </p>
      </div>
       <Card>
            <CardHeader>
                <CardTitle>Instructor Messages</CardTitle>
                <CardDescription>Communicate privately with your children's instructors.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[60vh]">
                    <div className="md:col-span-1 border-r pr-4 flex flex-col">
                        <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search instructors..." className="pl-8" />
                        </div>
                        <ScrollArea className="mt-4 flex-grow">
                            <div className="space-y-1">
                                {sampleInstructors.map(user => (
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
                                            <p className="text-xs text-muted-foreground truncate">{user.course}</p>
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
                                <p className="mt-2 text-sm text-center text-muted-foreground">Select a conversation to start messaging.</p>
                            </div>
                        </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
