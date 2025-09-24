
'use client';

import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const sampleMessages = [
    { sender: "Alice", message: "Hello Professor!", avatar: "https://picsum.photos/seed/student1/100/100" },
    { sender: "You", message: "Hi Alice, welcome!", isMe: true, avatar: "https://picsum.photos/seed/user-avatar/100/100" },
    { sender: "Bob", message: "I have a question about the last topic.", avatar: "https://picsum.photos/seed/student2/100/100" },
]

export function ChatPanel({ isOpen, onClose }: ChatPanelProps) {
  return (
    <div
      className={cn(
        'transition-all duration-300 ease-in-out flex-shrink-0 bg-background border-l',
        isOpen ? 'w-full max-w-sm' : 'w-0'
      )}
    >
       <div className={cn("flex flex-col h-full", !isOpen && "hidden")}>
         <CardHeader className="flex flex-row items-center justify-between p-4">
            <CardTitle className="text-lg">Live Chat</CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
            </Button>
         </CardHeader>
         <CardContent className="flex-1 p-4 overflow-hidden">
            <ScrollArea className="h-full pr-4">
                <div className="space-y-4">
                    {sampleMessages.map((msg, i) => (
                        <div key={i} className={cn("flex items-start gap-3", msg.isMe && "justify-end")}>
                           {!msg.isMe && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={msg.avatar} />
                                    <AvatarFallback>{msg.sender.charAt(0)}</AvatarFallback>
                                </Avatar>
                           )}
                           <div className="flex flex-col">
                                {!msg.isMe && <p className="text-xs text-muted-foreground">{msg.sender}</p>}
                                <div className={cn("p-3 rounded-lg max-w-xs", msg.isMe ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                    <p className="text-sm">{msg.message}</p>
                                </div>
                            </div>
                             {msg.isMe && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={msg.avatar} />
                                    <AvatarFallback>Y</AvatarFallback>
                                </Avatar>
                           )}
                        </div>
                    ))}
                </div>
            </ScrollArea>
         </CardContent>
         <div className="p-4 border-t">
            <div className="relative">
                <Input placeholder="Type a message..." className="pr-12" />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                    <Send className="h-4 w-4" />
                </Button>
            </div>
         </div>
       </div>
    </div>
  );
}
