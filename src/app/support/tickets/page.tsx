
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Ticket, Search, MoreHorizontal, ChevronDown, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';

const tickets = [
    { id: '#1138', subject: 'Platform-wide login issues', user: 'Superadmin', status: 'Open', priority: 'High', lastUpdate: '2m ago', description: 'Users are reporting that they are unable to log in to the platform. The issue seems to be intermittent and affects users across different roles. We need to investigate the authentication service immediately.' },
    { id: '#1139', subject: 'Cannot upload course video', user: 'Jane Doe', status: 'In Progress', priority: 'Medium', lastUpdate: '1h ago', description: 'An instructor is unable to upload a video file for a new lesson. The upload process fails with a generic "Upload Error". The file is an MP4 and is under the size limit.' },
    { id: '#1140', subject: 'Student can\'t see grades', user: 'John Smith', status: 'Open', priority: 'Medium', lastUpdate: '3h ago', description: 'A student has reported that their gradebook is not displaying any grades, even for completed assignments. This might be a data fetching issue on the student dashboard.' },
    { id: '#1141', subject: 'Certificate generation failed', user: 'Admin (Northwood)', status: 'Closed', priority: 'Low', lastUpdate: '1d ago', description: 'The certificate generation process failed for a student who completed a course. The error logs indicate a timeout when calling the PDF generation service.' },
];

export default function TicketsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Tickets</h2>
        <p className="mt-2 text-muted-foreground">
          View, manage, and respond to user support tickets.
        </p>
      </div>
      <Card>
        <CardHeader>
           <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <CardTitle className="flex items-center gap-2">
                        <Ticket className="h-6 w-6" />
                        Support Ticket Queue
                    </CardTitle>
                    <CardDescription>A list of all support tickets from all users.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                     <div className="relative flex-1 md:grow-0">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search tickets..."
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
                            <DropdownMenuCheckboxItem>Open</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>In Progress</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Closed</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[10%]">Ticket ID</TableHead>
                  <TableHead className="w-[30%]">Subject</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Last Update</TableHead>
                  <TableHead className="text-right w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((ticket) => (
                  <AccordionItem value={ticket.id} key={ticket.id} asChild>
                    <>
                      <TableRow className="hover:bg-muted/50 data-[state=open]:bg-muted">
                        <TableCell className="font-mono text-xs">{ticket.id}</TableCell>
                        <TableCell className="font-medium">{ticket.subject}</TableCell>
                        <TableCell>{ticket.user}</TableCell>
                        <TableCell>
                          <Badge variant={ticket.status === 'Closed' ? 'outline' : 'default'}>{ticket.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={ticket.priority === 'High' ? 'destructive' : (ticket.priority === 'Medium' ? 'secondary' : 'outline')}>{ticket.priority}</Badge>
                        </TableCell>
                        <TableCell>{ticket.lastUpdate}</TableCell>
                        <TableCell className="text-right">
                           <div className="flex justify-end items-center">
                             <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                 <AccordionTrigger className="w-full">
                                    <DropdownMenuItem className="w-full cursor-pointer">
                                        <MessageSquare className="mr-2 h-4 w-4" /> View Ticket
                                    </DropdownMenuItem>
                                 </AccordionTrigger>
                                 <DropdownMenuItem>Assign to Self</DropdownMenuItem>
                                 <DropdownMenuItem>Close Ticket</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                             <AccordionTrigger className="p-1 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                              </AccordionTrigger>
                           </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell colSpan={7} className="p-0">
                           <AccordionContent>
                                <div className="p-4 bg-muted/50 space-y-4">
                                  <h4 className="font-semibold">Ticket Details</h4>
                                  <p className="text-sm text-muted-foreground">{ticket.description}</p>
                                   <div className="space-y-2">
                                    <h5 className="font-semibold text-sm">Response</h5>
                                    <Textarea placeholder="Type your response here..."/>
                                    <Button size="sm">Post Reply</Button>
                                  </div>
                                </div>
                          </AccordionContent>
                        </TableCell>
                      </TableRow>
                    </>
                  </AccordionItem>
                ))}
              </TableBody>
            </Table>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
