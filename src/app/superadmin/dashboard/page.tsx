
'use client';

import {
  Users,
  Building,
  BookOpen,
  DollarSign,
  AlertTriangle,
  ShieldCheck,
  Settings,
  BarChart,
  Ticket,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { InfoCard } from '@/components/info-card';
import { QuickLink } from '@/components/quick-link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const platformStats = [
  { title: 'Total Users', value: '12,450', icon: Users },
  { title: 'Active Institutions', value: '32', icon: Building },
  { title: 'Total Courses', value: '580', icon: BookOpen },
  { title: 'Total Revenue', value: '$1,250,000', icon: DollarSign },
];

const actionItems = [
  {
    title: 'New Institution Request',
    description: 'Oakwood University has requested to join the platform.',
    icon: Building,
  },
  {
    title: 'Escalated Support Ticket',
    description: 'Ticket #1138 regarding platform-wide login issues.',
    icon: Ticket,
  },
  {
    title: 'System Performance Alert',
    description: 'High CPU usage detected on main database.',
    icon: AlertTriangle,
  },
];

export default function SuperadminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
          Superadmin Dashboard
        </h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Here is an overview of the entire Academix platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {platformStats.map(stat => (
          <InfoCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Access</CardTitle>
            <CardDescription>
              Navigate to key areas of the platform.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <QuickLink
              href="/superadmin/admins"
              title="Manage Admins"
              description="Onboard and manage institutions"
              icon={ShieldCheck}
            />
            <QuickLink
              href="/superadmin/users"
              title="Global Users"
              description="View all users on the platform"
              icon={Users}
            />
            <QuickLink
              href="/superadmin/catalog"
              title="Global Catalog"
              description="Oversee all courses"
              icon={BookOpen}
            />
            <QuickLink
              href="/superadmin/platform"
              title="Platform Settings"
              description="Configure global settings"
              icon={Settings}
            />
            <QuickLink
              href="/superadmin/reports"
              title="Platform Reports"
              description="Generate platform-wide analytics"
              icon={BarChart}
            />
            <QuickLink
              href="/superadmin/tickets"
              title="All Tickets"
              description="View all support tickets"
              icon={Ticket}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Action Items</CardTitle>
            <CardDescription>
              High-priority tasks and notifications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {actionItems.map(item => (
                  <TableRow key={item.title}>
                    <TableCell>
                      <div className="flex items-start gap-3">
                        <item.icon className="h-5 w-5 text-muted-foreground mt-1" />
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
