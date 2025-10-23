
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, PlusCircle, Search, Mail, MoreHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

const initialUsers = [
    { name: 'Alice Johnson', email: 'alice.j@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user3/100/100', lastLogin: '1 day ago' },
    { name: 'Bob Williams', email: 'bob.w@institution.com', role: 'Student', status: 'Inactive', avatar: 'https://picsum.photos/seed/user4/100/100', lastLogin: '1 week ago' },
    { name: 'Charlie Brown', email: 'charlie.b@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user5/100/100', lastLogin: '2 days ago' },
    { name: 'Diana Prince', email: 'diana.p@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user6/100/100', lastLogin: '5 hours ago' },
    { name: 'Ethan Hunt', email: 'ethan.h@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user7/100/100', lastLogin: '3 days ago' },
    { name: 'Fiona Glenanne', email: 'fiona.g@institution.com', role: 'Student', status: 'Inactive', avatar: 'https://picsum.photos/seed/user8/100/100', lastLogin: '2 weeks ago' },
    { name: 'George Costanza', email: 'george.c@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user9/100/100', lastLogin: '1 day ago' },
    { name: 'Hannah Montana', email: 'hannah.m@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user10/100/100', lastLogin: '6 hours ago' },
    { name: 'Indiana Jones', email: 'indy.j@institution.com', role: 'Student', status: 'Active', avatar: 'https://picsum.photos/seed/user11/100/100', lastLogin: '4 days ago' },
    { name: 'Jack Sparrow', email: 'jack.s@institution.com', role: 'Student', status: 'Inactive', avatar: 'https://picsum.photos/seed/user12/100/100', lastLogin: '1 month ago' },
    { name: 'Jane Doe', email: 'jane.doe@institution.com', role: 'Instructor', status: 'Active', avatar: 'https://picsum.photos/seed/user1/100/100', lastLogin: '2 hours ago' },
    { name: 'John Smith', email: 'john.smith@institution.com', role: 'Instructor', status: 'Active', avatar: 'https://picsum.photos/seed/user2/100/100', lastLogin: '5 hours ago' },
];

type User = typeof initialUsers[0];

export function StudentDirectoryTab() {
  const [users, setUsers] = React.useState<User[]>(initialUsers);
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  
  const studentUsers = users.filter(u => u.role === 'Student');
  const totalPages = Math.ceil(studentUsers.length / itemsPerPage);
  const paginatedUsers = studentUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);


  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6" />
              Student Directory
            </CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search students..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Filter Status <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Active</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Inactive</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full space-y-2">
          {paginatedUsers.map(user => (
            <AccordionItem value={user.email} key={user.email} className="border rounded-lg hover:bg-accent/50 data-[state=open]:bg-accent/50">
              <div className="grid grid-cols-3 items-center p-2 pr-4 font-medium text-left">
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
                <div className="text-center">
                  <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>{user.status}</Badge>
                </div>
                <div className="flex items-center justify-end gap-2 ml-auto">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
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
              <AccordionContent>
                <div className="p-4 bg-muted/20 rounded-b-lg space-y-4 ml-12 border-l-2 border-primary/20">
                  <h4 className="font-semibold">User Details</h4>
                  <p className="text-sm"><strong>Last Login:</strong> {user.lastLogin}</p>
                  <p className="text-sm"><strong>Enrolled Courses:</strong> Placeholder for list of courses.</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.max(1, p - 1)); }} disabled={currentPage === 1}/>
            </PaginationItem>
             {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <PaginationItem key={page}>
                    <PaginationLink href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(page); }} isActive={currentPage === page}>
                        {page}
                    </PaginationLink>
                </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.min(totalPages, p + 1)); }} disabled={currentPage === totalPages}/>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardContent>
    </Card>
  );
}
