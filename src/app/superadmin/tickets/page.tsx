
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Ticket, Search, MoreHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';

const tickets = [
    { id: '#1138', subject: 'Platform-wide login issues', user: 'Superadmin', status: 'Open', priority: 'High', lastUpdate: '2m ago' },
    { id: '#1139', subject: 'Cannot upload course video', user: 'Jane Doe', status: 'In Progress', priority: 'Medium', lastUpdate: '1h ago' },
    { id: '#1140', subject: 'Student can\'t see grades', user: 'John Smith', status: 'Open', priority: 'Medium', lastUpdate: '3h ago' },
    { id: '#1141', subject: 'Certificate generation failed', user: 'Admin (Northwood)', status: 'Closed', priority: 'Low', lastUpdate: '1d ago' },
];

export default function AllTicketsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">All Tickets</h2>
        <p className="mt-2 text-muted-foreground">
          View and manage all support tickets across the platform.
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Last Update</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id}>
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
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Ticket</DropdownMenuItem>
                        <DropdownMenuItem>Assign to Self</DropdownMenuItem>
                        <DropdownMenuItem>Close Ticket</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
