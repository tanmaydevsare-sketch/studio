
'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  PlusCircle,
  Search,
  MoreHorizontal,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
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

const initialAdmins = [
  {
    id: 'admin-1',
    name: 'Northwood University',
    adminName: 'John Doe',
    email: 'johndoe@northwood.edu',
    status: 'Active',
    dateAdded: '2023-01-15',
  },
  {
    id: 'admin-2',
    name: 'Southlake College',
    adminName: 'Jane Smith',
    email: 'janesmith@southlake.edu',
    status: 'Active',
    dateAdded: '2023-03-22',
  },
  {
    id: 'admin-3',
    name: 'Westfield Academy',
    adminName: 'Peter Jones',
    email: 'peterjones@westfield.com',
    status: 'Inactive',
    dateAdded: '2023-05-30',
  },
];

export default function ManageAdminsPage() {
  const [admins, setAdmins] = useState(initialAdmins);
  const [isAddAdminOpen, setAddAdminOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
          Manage Admins
        </h2>
        <p className="mt-2 text-muted-foreground">
          Onboard and manage direct-customer institutions and their primary
          administrators.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6" />
                Institution Admins
              </CardTitle>
              <CardDescription>
                A list of all direct-customer institutions on the platform.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search institutions..."
                  className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                />
              </div>
              <Dialog open={isAddAdminOpen} onOpenChange={setAddAdminOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Institution
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Onboard New Institution</DialogTitle>
                    <DialogDescription>
                      Create a new institutional account and its primary admin.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="institution-name">Institution Name</Label>
                      <Input
                        id="institution-name"
                        placeholder="e.g., Redwood University"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-name">Admin Full Name</Label>
                      <Input
                        id="admin-name"
                        placeholder="e.g., Maria Garcia"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="e.g., maria.garcia@redwood.edu"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setAddAdminOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={() => setAddAdminOpen(false)}>
                      Onboard
                    </Button>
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
                <TableHead>Institution</TableHead>
                <TableHead>Primary Admin</TableHead>
                <TableHead>Date Added</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admins.map(admin => (
                <TableRow key={admin.id}>
                  <TableCell className="font-medium">{admin.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span>{admin.adminName}</span>
                      <span className="text-xs text-muted-foreground">
                        {admin.email}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{admin.dateAdded}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        admin.status === 'Active' ? 'default' : 'secondary'
                      }
                    >
                      {admin.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Deactivate</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          Delete
                        </DropdownMenuItem>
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
