
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users2, PlusCircle, Search, Mail, Link as LinkIcon, MoreHorizontal, ChevronDown, Edit, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/components/ui/use-toast';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const initialChildren = [
  {
    id: 'child-1',
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    avatar: 'https://picsum.photos/seed/child1/100/100',
    enrolledCourses: 3,
    averageGrade: 'A-',
    status: 'Active',
    courses: [
        { name: 'Intro to Web Dev', progress: 90, grade: 'A-', instructor: 'Jane Doe' },
        { name: 'Advanced JavaScript', progress: 60, grade: 'B', instructor: 'John Smith' },
    ]
  },
  {
    id: 'child-2',
    name: 'Mia Garcia',
    email: 'mia.g@example.com',
    avatar: 'https://picsum.photos/seed/child2/100/100',
    enrolledCourses: 2,
    averageGrade: 'B+',
    status: 'Active',
    courses: [
        { name: 'UX Design Fundamentals', progress: 40, grade: 'B+', instructor: 'Alice Johnson' },
    ]
  },
];


export default function MyChildrenPage() {
  const [children, setChildren] = useState(initialChildren);
  const [isAddChildOpen, setAddChildOpen] = useState(false);
  const [newChildEmail, setNewChildEmail] = useState('');
  const { toast } = useToast();
  const router = useRouter();
  
  const [isEditProfileOpen, setEditProfileOpen] = useState(false);
  const [editingChild, setEditingChild] = useState<(typeof initialChildren[0]) | null>(null);

  const [isMessageDialogOpen, setMessageDialogOpen] = useState(false);
  const [messagingChild, setMessagingChild] = useState<(typeof initialChildren[0]) | null>(null);

  const handleLinkChild = () => {
    if (!newChildEmail.trim()) {
        toast({ variant: 'destructive', title: 'Email is required' });
        return;
    }
    const newChild = {
        id: `child-${Date.now()}`,
        name: newChildEmail.split('@')[0],
        email: newChildEmail,
        avatar: `https://picsum.photos/seed/${newChildEmail}/100/100`,
        enrolledCourses: 0,
        averageGrade: 'N/A',
        status: 'Pending',
        courses: []
    };
    setChildren(prev => [...prev, newChild]);
    setNewChildEmail('');
    setAddChildOpen(false);
    toast({
        title: 'Invite Sent',
        description: `A link request has been sent to ${newChildEmail}.`
    });
  };

  const handleUnlinkChild = (childId: string) => {
    const childName = children.find(c => c.id === childId)?.name;
    setChildren(prev => prev.filter(c => c.id !== childId));
    toast({
        title: 'Child Unlinked',
        description: `${childName || 'The child'} has been unlinked from your account.`,
    });
  };

  const handleEditProfile = (child: typeof initialChildren[0]) => {
      setEditingChild(child);
      setEditProfileOpen(true);
  };
  
  const handleSaveProfile = () => {
      if (!editingChild) return;
      
      setChildren(prev => prev.map(c => c.id === editingChild.id ? editingChild : c));
      
      toast({
        title: 'Profile Saved',
        description: `${editingChild.name}'s profile has been updated.`,
      });
      setEditProfileOpen(false);
      setEditingChild(null);
  };

  const handleMessageInstructor = (e: React.MouseEvent, child: typeof initialChildren[0]) => {
    e.stopPropagation();
    setMessagingChild(child);
    setMessageDialogOpen(true);
  };

  const handleSendMessage = () => {
    toast({
      title: 'Message Sent!',
      description: `Your message regarding ${messagingChild?.name} has been sent.`,
    });
    setMessageDialogOpen(false);
    setMessagingChild(null);
  };

  const instructorsForChild = messagingChild ? [...new Set(messagingChild.courses.map(c => c.instructor))] : [];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Children</h2>
        <p className="mt-2 text-muted-foreground">
          Manage and view the progress of your children.
        </p>
      </div>
      <Card>
        <CardHeader>
           <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users2 className="h-6 w-6" />
                  Linked Children
                </CardTitle>
                <CardDescription>A list of your children on the platform.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                 <div className="relative flex-1 md:grow-0">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search children..."
                    className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                  />
                </div>
                 <Dialog open={isAddChildOpen} onOpenChange={setAddChildOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Link Child
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Link a New Child</DialogTitle>
                            <DialogDescription>
                                Enter your child's email address to link their account.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="child-email">Child's Email</Label>
                                <Input id="child-email" placeholder="e.g., alex.j@example.com" value={newChildEmail} onChange={e => setNewChildEmail(e.target.value)} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setAddChildOpen(false)}>Cancel</Button>
                            <Button onClick={handleLinkChild}>Send Link Request</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
           </div>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full space-y-4">
                {children.map(child => (
                    <AccordionItem value={child.id} key={child.id} className="border rounded-lg hover:bg-accent/50">
                        <div className="flex items-center w-full p-4 font-medium text-left">
                            <AccordionTrigger className="flex-1 p-0 hover:no-underline [&[data-state=open]>svg]:hidden">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-4">
                                        <Avatar className="h-12 w-12">
                                            <AvatarImage src={child.avatar} alt={child.name} />
                                            <AvatarFallback>{child.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <h3 className="font-semibold text-lg">{child.name}</h3>
                                            <p className="text-sm text-muted-foreground">{child.email}</p>
                                        </div>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <div className="flex-1 flex justify-center text-sm text-center">
                                <div>
                                    <p className="font-semibold">{child.enrolledCourses}</p>
                                    <p className="text-xs text-muted-foreground">Courses</p>
                                </div>
                            </div>
                             <div className="flex-1 flex justify-center text-sm text-center">
                                <div>
                                    <p className="font-semibold">{child.averageGrade}</p>
                                    <p className="text-xs text-muted-foreground">Avg. Grade</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-end gap-2 ml-4">
                                 <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                        <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => handleEditProfile(child)}>
                                            <Edit className="mr-2 h-4 w-4"/> Edit Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={(e) => handleMessageInstructor(e, child)}>
                                            <Mail className="mr-2 h-4 w-4"/> Message Instructor
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-500" onClick={() => handleUnlinkChild(child.id)}>
                                            <LinkIcon className="mr-2 h-4 w-4"/> Unlink Child
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                                </AccordionTrigger>
                            </div>
                        </div>
                        <AccordionContent>
                             <div className="p-4 bg-muted/20 rounded-b-lg space-y-4 ml-12 mr-4 mb-4 border-l-2 border-primary/20">
                                <h4 className="font-semibold">Course Progress</h4>
                                {child.courses.length > 0 ? child.courses.map(course => (
                                    <div key={course.name}>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm font-medium">{course.name}</span>
                                            <span className="text-sm text-muted-foreground">Grade: {course.grade}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Progress value={course.progress} className="h-2 flex-1" />
                                            <span className="text-xs font-semibold">{course.progress}%</span>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-sm text-muted-foreground">Not enrolled in any courses yet.</p>
                                )}
                              </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
           </Accordion>
        </CardContent>
      </Card>
      
       <Dialog open={isEditProfileOpen} onOpenChange={setEditProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile for {editingChild?.name}</DialogTitle>
            <DialogDescription>
              Update your child's information below.
            </DialogDescription>
          </DialogHeader>
          {editingChild && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-child-name">Name</Label>
                <Input
                  id="edit-child-name"
                  value={editingChild.name}
                  onChange={(e) => setEditingChild({ ...editingChild, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-child-email">Email</Label>
                <Input
                  id="edit-child-email"
                  type="email"
                  value={editingChild.email}
                  onChange={(e) => setEditingChild({ ...editingChild, email: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditProfileOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveProfile}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isMessageDialogOpen} onOpenChange={setMessageDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Message Instructor</DialogTitle>
            <DialogDescription>
              Send a message regarding {messagingChild?.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="instructor-select">Instructor</Label>
                <Select>
                    <SelectTrigger id="instructor-select">
                        <SelectValue placeholder="Select an instructor..." />
                    </SelectTrigger>
                    <SelectContent>
                        {instructorsForChild.map(instructor => (
                            <SelectItem key={instructor} value={instructor}>{instructor}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="message-content">Message</Label>
                <Textarea id="message-content" placeholder="Type your message here..." className="min-h-[150px]" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setMessageDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSendMessage}><Send className="mr-2 h-4 w-4" /> Send Message</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
