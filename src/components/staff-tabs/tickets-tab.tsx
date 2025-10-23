
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Ticket, PlusCircle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

const initialTickets = [
    { id: '#4523', subject: 'Student login issue', user: 'Alice Johnson', status: 'Open', priority: 'Medium', lastUpdate: '1h ago' },
    { id: '#4524', subject: 'Course content not loading', user: 'Bob Williams', status: 'Closed', priority: 'Low', lastUpdate: '2d ago' },
    { id: '#4525', subject: 'Cannot access quiz', user: 'Charlie Brown', status: 'Open', priority: 'High', lastUpdate: '15m ago' },
    { id: '#4526', subject: 'Certificate not generated', user: 'Diana Prince', status: 'In Progress', priority: 'Medium', lastUpdate: '4h ago' },
    { id: '#4527', subject: 'Payment failed for course', user: 'Ethan Hunt', status: 'Open', priority: 'High', lastUpdate: '30m ago' },
    { id: '#4528', subject: 'Video playback error', user: 'Fiona Glenanne', status: 'Closed', priority: 'Low', lastUpdate: '1w ago' },
    { id: '#4529', subject: 'Discussion forum not visible', user: 'George Costanza', status: 'Open', priority: 'Low', lastUpdate: '6h ago' },
    { id: '#4530', subject: 'Wrong grade recorded', user: 'Hannah Montana', status: 'In Progress', priority: 'High', lastUpdate: '1d ago' },
    { id: '#4531', subject: 'Unable to submit assignment', user: 'Indiana Jones', status: 'Open', priority: 'Medium', lastUpdate: '2h ago' },
    { id: '#4532', subject: 'Profile picture not updating', user: 'Jack Sparrow', status: 'Closed', priority: 'Low', lastUpdate: '3d ago' },
];

export function TicketsTab() {
  const [isTicketDialogOpen, setTicketDialogOpen] = React.useState(false);
  const [tickets, setTickets] = React.useState(initialTickets);
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 5;
  const { toast } = useToast();

  const handleCreateTicket = () => {
    toast({
      title: 'Ticket Created',
      description: 'Your support ticket has been submitted.',
    });
    setTicketDialogOpen(false);
  };
  
  const totalPages = Math.ceil(tickets.length / itemsPerPage);
  const paginatedTickets = tickets.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Ticket className="h-6 w-6" />
              Support Tickets
            </CardTitle>
            <CardDescription>Raise a ticket for technical support.</CardDescription>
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
            <Dialog open={isTicketDialogOpen} onOpenChange={setTicketDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" /> Raise a Ticket
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create a New Support Ticket</DialogTitle>
                  <DialogDescription>
                    Describe your issue and a support agent will get back to you.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="ticket-subject">Subject</Label>
                    <Input id="ticket-subject" placeholder="e.g., Unable to enroll student" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ticket-description">Description</Label>
                    <Textarea id="ticket-description" placeholder="Please provide details about the issue..." />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setTicketDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleCreateTicket}>Submit Ticket</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket ID</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Regarding</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Update</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedTickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell className="font-mono text-xs">{ticket.id}</TableCell>
                <TableCell className="font-medium">{ticket.subject}</TableCell>
                <TableCell>{ticket.user}</TableCell>
                <TableCell>
                  <Badge variant={ticket.status === 'Closed' ? 'outline' : 'default'}>{ticket.status}</Badge>
                </TableCell>
                <TableCell>{ticket.lastUpdate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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
