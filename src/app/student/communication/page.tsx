
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, Link as LinkIcon, Search, ChevronDown, ExternalLink, Send, Users } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { recommendedLinks, courses } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/components/ui/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const sampleInstructors = [
    { name: "Jane Doe", avatar: "https://picsum.photos/seed/user1/100/100", course: "Intro to Web Dev", conversation: [{ sender: 'Jane', text: "Welcome to the course! Let me know if you have questions."}] },
    { name: "John Smith", avatar: "https://picsum.photos/seed/user2/100/100", course: "Advanced JavaScript", conversation: [{ sender: 'John', text: "Just a reminder about the upcoming assignment."}] },
];

function RecommendedLinksTab() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
    
    const studentCourses = [...new Set(recommendedLinks.map(link => link.courseId))];

    const handleCourseFilterChange = (courseId: string) => {
        setSelectedCourses(prev => 
            prev.includes(courseId) 
            ? prev.filter(id => id !== courseId) 
            : [...prev, courseId]
        );
    };

    const filteredLinks = recommendedLinks.filter(link => {
        const matchesSearch = link.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              link.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCourse = selectedCourses.length === 0 || selectedCourses.includes(link.courseId);
        return matchesSearch && matchesCourse;
    });
    
    const groupedLinks = filteredLinks.reduce((acc, link) => {
        if (!acc[link.courseId]) {
            acc[link.courseId] = [];
        }
        acc[link.courseId].push(link);
        return acc;
    }, {} as Record<string, typeof filteredLinks>);
    
    const getCourseName = (courseId: string) => {
        return courses.find(c => c.id === courseId)?.title || 'General';
    };
    
    const courseIdsWithLinks = Object.keys(groupedLinks);
    
  return (
      <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search links..." 
                        className="pl-10" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                            Filter by Course <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>Courses</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {studentCourses.map(courseId => (
                            <DropdownMenuCheckboxItem
                                key={courseId}
                                checked={selectedCourses.includes(courseId)}
                                onCheckedChange={() => handleCourseFilterChange(courseId)}
                            >
                                {getCourseName(courseId)}
                            </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </CardHeader>
        <CardContent>
            {courseIdsWithLinks.length > 0 ? (
                 <Accordion type="multiple" defaultValue={courseIdsWithLinks.map(id => `course-${id}`)} className="w-full">
                    {courseIdsWithLinks.map(courseId => (
                        <AccordionItem value={`course-${courseId}`} key={courseId}>
                            <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                                {getCourseName(courseId)}
                            </AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <div className="space-y-3">
                                    {groupedLinks[courseId].map(link => (
                                         <div key={link.id} className="border rounded-lg p-4 bg-background/50 hover:bg-accent/50 transition-colors">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-semibold text-base">{link.title}</h3>
                                                    <p className="text-sm text-muted-foreground mt-1">{link.description}</p>
                                                    <p className="text-xs text-muted-foreground mt-2">Shared by: {link.instructor}</p>
                                                </div>
                                                <Button asChild variant="outline" size="sm" className="ml-4 flex-shrink-0">
                                                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                                                        Visit <ExternalLink className="ml-2 h-4 w-4" />
                                                    </a>
                                                </Button>
                                            </div>
                                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline truncate block mt-1">
                                                {link.url}
                                            </a>
                                         </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                 </Accordion>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <LinkIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">No Links Found</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
            )}
        </CardContent>
      </Card>
  )
}

function InboxTab() {
  const [activeConversation, setActiveConversation] = useState<typeof sampleInstructors[0] | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const { toast } = useToast();

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeConversation) return;

    const newMessage = { sender: 'You', text: messageInput };
    activeConversation.conversation.push(newMessage);

    setMessageInput('');
    toast({ title: "Message Sent" });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inbox</CardTitle>
        <CardDescription>Messages and announcements from your instructors will appear here.</CardDescription>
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
                {sampleInstructors.map(instructor => (
                  <div
                    key={instructor.name}
                    className={cn(
                      "flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-accent",
                      activeConversation?.name === instructor.name && "bg-accent"
                    )}
                    onClick={() => setActiveConversation(instructor)}
                  >
                    <Avatar>
                      <AvatarImage src={instructor.avatar} />
                      <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 truncate">
                      <p className="font-semibold text-sm">{instructor.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{instructor.course}</p>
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
  )
}

export default function CommunicationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          View messages, announcements, and recommended links from your instructors.
        </p>
      </div>

       <Tabs defaultValue="inbox" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="inbox">
            <Mail className="mr-2 h-4 w-4" />
            Inbox
          </TabsTrigger>
          <TabsTrigger value="links">
            <LinkIcon className="mr-2 h-4 w-4" />
            Recommended Links
          </TabsTrigger>
        </TabsList>
        <TabsContent value="inbox" className="mt-6">
            <InboxTab />
        </TabsContent>
        <TabsContent value="links" className="mt-6">
            <RecommendedLinksTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
