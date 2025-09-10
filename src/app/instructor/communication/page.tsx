
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Megaphone, MessageSquare, MessagesSquare, Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const sampleStudents = [
    { name: "Alice Johnson", avatar: "https://picsum.photos/seed/student1/100/100", lastMessage: "Thanks for the feedback!", time: "2h ago" },
    { name: "Bob Williams", avatar: "https://picsum.photos/seed/student2/100/100", lastMessage: "I have a question about...", time: "1d ago" },
]

const sampleForums = [
    { title: "Module 2 CSS Questions", course: "Intro to Web Dev", replies: 12, lastPost: "3h ago" },
    { title: "Project Ideas Brainstorm", course: "Advanced JavaScript", replies: 8, lastPost: "Yesterday" }
]


export default function CommunicationPage() {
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
                            <Select>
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
                            <Textarea id="announcement-message" placeholder="Type your announcement here..." className="min-h-[150px]" />
                        </div>
                        <Button size="lg">Post Announcement</Button>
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
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           <div className="md:col-span-1 border-r pr-4">
                                <div className="relative">
                                     <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                     <Input placeholder="Search students..." className="pl-8" />
                                </div>
                                <div className="mt-4 space-y-2">
                                    {sampleStudents.map(student => (
                                        <div key={student.name} className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-accent">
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
                           </div>
                           <div className="md:col-span-2">
                               <div className="flex flex-col h-96 border rounded-lg">
                                   <div className="flex-1 p-4">
                                       <p className="text-sm text-center text-muted-foreground">Select a conversation to view messages.</p>
                                   </div>
                                   <div className="p-4 border-t bg-muted/50">
                                       <Input placeholder="Type a message..." disabled/>
                                   </div>
                               </div>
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
                            <Button>Create New Forum</Button>
                        </div>
                        <div className="space-y-3">
                            {sampleForums.map(forum => (
                                <div key={forum.title} className="border rounded-lg p-4 flex justify-between items-center">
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
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
    </div>
  );
}
