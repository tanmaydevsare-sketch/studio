
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users2, PlusCircle, Search, Mail, Link as LinkIcon, MoreHorizontal } from 'lucide-react';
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

const initialChildren = [
  {
    id: 'child-1',
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    avatar: 'https://picsum.photos/seed/child1/100/100',
    enrolledCourses: 3,
    averageGrade: 'A-',
  },
  {
    id: 'child-2',
    name: 'Mia Garcia',
    email: 'mia.g@example.com',
    avatar: 'https://picsum.photos/seed/child2/100/100',
    enrolledCourses: 2,
    averageGrade: 'B+',
  },
];


export default function MyChildrenPage() {
  const [children, setChildren] = useState(initialChildren);
  const [isAddChildOpen, setAddChildOpen] = useState(false);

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
                                Enter your child's email address or unique code to link their account.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="child-email">Child's Email</Label>
                                <Input id="child-email" placeholder="e.g., alex.j@example.com" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setAddChildOpen(false)}>Cancel</Button>
                            <Button onClick={() => setAddChildOpen(false)}>Send Link Request</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
           </div>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
                {children.map(child => (
                    <div key={child.id} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
                        <div className="grid grid-cols-2 gap-4 text-sm text-center">
                            <div>
                                <p className="font-semibold">{child.enrolledCourses}</p>
                                <p className="text-xs text-muted-foreground">Courses</p>
                            </div>
                             <div>
                                <p className="font-semibold">{child.averageGrade}</p>
                                <p className="text-xs text-muted-foreground">Avg. Grade</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline">View Progress</Button>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>Message Instructors</DropdownMenuItem>
                                    <DropdownMenuItem>Unlink Child</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                ))}
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
