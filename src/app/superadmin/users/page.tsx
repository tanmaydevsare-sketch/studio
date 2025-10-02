
'use client';

import { useState } from 'react';
import {
  Globe,
  PlusCircle,
  Search,
  MoreHorizontal,
  ChevronDown,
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
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const allUsers = [
  {
    id: 'user-1',
    name: 'Jane Doe',
    email: 'jane.doe@institution.com',
    role: 'Instructor',
    institution: 'Northwood University',
    status: 'Active',
    avatar: 'https://picsum.photos/seed/user1/100/100',
  },
  {
    id: 'user-2',
    name: 'John Smith',
    email: 'john.smith@institution.com',
    role: 'Instructor',
    institution: 'Southlake College',
    status: 'Active',
    avatar: 'https://picsum.photos/seed/user2/100/100',
  },
  {
    id: 'user-3',
    name: 'Alice Johnson',
    email: 'alice.j@institution.com',
    role: 'Student',
    institution: 'Northwood University',
    status: 'Active',
    avatar: 'https://picsum.photos/seed/user3/100/100',
  },
  {
    id: 'user-4',
    name: 'Peter Jones',
    email: 'peterjones@westfield.com',
    role: 'Admin',
    institution: 'Westfield Academy',
    status: 'Inactive',
    avatar: 'https://picsum.photos/seed/user4/100/100',
  },
];

export default function GlobalUsersPage() {
  const [users, setUsers] = useState(allUsers);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
          Global Users
        </h2>
        <p className="mt-2 text-muted-foreground">
          View and manage all user accounts across the entire platform.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-6 w-6" />
                All Platform Users
              </CardTitle>
              <CardDescription>
                A directory of every user on the Academix platform.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search all users..."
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
                  <DropdownMenuCheckboxItem>Superadmin</DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>Admin</DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>Instructor</DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>Student</DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Institution</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>
                          {user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>{user.institution}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        user.status === 'Active' ? 'default' : 'secondary'
                      }
                    >
                      {user.status}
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
                        <DropdownMenuItem>Suspend User</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          Delete User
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
