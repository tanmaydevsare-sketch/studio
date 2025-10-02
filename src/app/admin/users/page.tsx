
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, PlusCircle, Search, Mail, MoreHorizontal, ChevronDown, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const users = [
    { name: 'Jane Doe', email: 'jane.doe@institution.com', role: 'Instructor', status: 'Active', avatar: 'https://picsum.photos/seed/user1/100/100', lastLogin: '2 hours ago' },
    { name: 'John Smith', email: 'john.smith@institution.com', role: 'Instructor', status: 'Active', avatar: 'https://picsum.photos/seed/user2/100/100', lastLogin: '5 hours ago' },
    { name: 'Alice Johnson', email: 'alice.j@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user3/100/100', lastLogin: '1 day ago' },
    { name: 'Bob Williams', email: 'bob.w@institution.com', role: 'Student', status: 'Inactive', avatar: 'https://picsum.photos/seed/user4/100/100', lastLogin: '1 week ago' },
];

export default function ManageUsersPage() {
  const [isAddUserOpen, setIsAddUserOpen] = React.useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Manage Users</h2>
        <p className="mt-2 text-muted-foreground">
          Add, edit, and manage all users within your institution.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6" />
                User Directory
              </CardTitle>
               <CardDescription>A list of all users in your institution.</CardDescription>
            </div>
             <div className="flex items-center gap-2">
                 <div className="relative flex-1 md:grow-0">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search users..."
                    className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                  />
                </div>
                 <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                      Filter Role <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Filter by Role</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem checked>Instructor</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem>Student</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem>Staff</DropdownMenuCheckboxItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                    <DialogTrigger asChild>
                        <Button>
                          <PlusCircle className="mr-2 h-4 w-4" /> Add User
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New User</DialogTitle>
                            <DialogDescription>
                                Manually create a new user account for your institution.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="new-user-name">Full Name</Label>
                                <Input id="new-user-name" placeholder="e.g., John Doe" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new-user-email">Email</Label>
                                <Input id="new-user-email" type="email" placeholder="e.g., john.doe@example.com" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new-user-role">Role</Label>
                                <Select>
                                    <SelectTrigger id="new-user-role">
                                        <SelectValue placeholder="Select a role..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="student">Student</SelectItem>
                                        <SelectItem value="instructor">Instructor</SelectItem>
                                        <SelectItem value="staff">Staff</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>Cancel</Button>
                            <Button onClick={() => setIsAddUserOpen(false)}>Add User</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
           <Accordion type="single" collapsible className="w-full space-y-2">
            {users.map(user => (
              <AccordionItem value={user.email} key={user.email} className="border rounded-lg hover:bg-accent/50 data-[state=open]:bg-accent/50">
                <div className="flex items-center w-full p-2 pr-4 font-medium text-left">
                    <div className="grid grid-cols-4 items-center w-full gap-4 text-left">
                        <AccordionTrigger className="hover:no-underline p-0 col-span-3">
                            <div className="grid grid-cols-3 items-center w-full gap-4">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={user.avatar} />
                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{user.name}</p>
                                        <p className="text-xs text-muted-foreground">{user.email}</p>
                                    </div>
                                </div>
                                <div className="text-center">{user.role}</div>
                                <div className="text-center">
                                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>{user.status}</Badge>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <div className="flex items-center justify-end gap-2 ml-auto">
                          <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Deactivate</DropdownMenuItem>
                                <DropdownMenuSeparator/>
                                <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                              </DropdownMenuContent>
                          </DropdownMenu>
                          <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                          </AccordionTrigger>
                        </div>
                    </div>
                </div>
                <AccordionContent>
                  <div className="p-4 bg-muted/20 rounded-b-lg space-y-4 ml-12 border-l-2 border-primary/20">
                    <h4 className="font-semibold">User Details</h4>
                    <p className="text-sm"><strong>Last Login:</strong> {user.lastLogin}</p>
                    <p className="text-sm"><strong>Recent Activity:</strong> Placeholder for recent user activity feed.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
