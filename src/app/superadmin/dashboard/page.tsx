
'use client';

import {
  Users,
  Building,
  DollarSign,
  BarChart,
  UserSquare,
  GraduationCap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { QuickLink } from '@/components/quick-link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Bar as RechartsBar, BarChart as RechartsBarChart, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';


const revenueBreakdownData = [
  { source: 'Institutions', revenue: 750000 },
  { source: 'Indie Instructors', revenue: 350000 },
  { source: 'Course Sales', revenue: 150000 },
];

const chartConfig = {
  revenue: {
    label: 'Revenue',
    color: 'hsl(var(--primary))',
  },
};

const recentTransactions = [
    { id: 'TRN001', type: 'Subscription', source: 'Northwood University', amount: '$5,000.00', date: '2 hours ago' },
    { id: 'TRN002', type: 'Subscription', source: 'Jane Doe (Creator Pro)', amount: '$29.99', date: '5 hours ago' },
    { id: 'TRN003', type: 'Course Sale', source: 'Bob W. (Student)', amount: '$49.99', date: '1 day ago' },
    { id: 'TRN004', type: 'Subscription', source: 'Southlake College', amount: '$5,000.00', date: '2 days ago' },
]

export default function SuperadminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
          Superadmin Dashboard
        </h2>
        <p className="mt-2 text-muted-foreground">
          A financial overview of the Academix platform.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
           <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$1,250,000</div>
                    <p className="text-xs text-muted-foreground">Lifetime gross volume</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Recurring Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$95,000</div>
                    <p className="text-xs text-muted-foreground">+5.2% from last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Sales (30 days)</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$12,450</div>
                    <p className="text-xs text-muted-foreground">Direct course sales</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Paying Customers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">485</div>
                    <p className="text-xs text-muted-foreground">Institutions, Instructors & Students</p>
                </CardContent>
            </Card>
       </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Revenue Breakdown</CardTitle>
                    <CardDescription>Revenue by customer type for the last 30 days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="w-full h-[250px]">
                        <RechartsBarChart data={revenueBreakdownData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="source" tickLine={false} axisLine={false} fontSize={12} />
                            <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `$${value/1000}k`} />
                            <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                            <RechartsBar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </RechartsBarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>A log of the most recent payments collected.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Source</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentTransactions.map(item => (
                            <TableRow key={item.id}>
                                <TableCell className="font-medium">{item.source}</TableCell>
                                <TableCell>
                                    <Badge variant="outline">{item.type}</Badge>
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">{item.date}</TableCell>
                                <TableCell className="text-right font-mono">{item.amount}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Growth</CardTitle>
                     <CardDescription>New paying customer growth in the last 30 days.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center">
                        <Building className="h-6 w-6 text-muted-foreground" />
                        <div className="ml-4 flex-1">
                            <p className="text-sm font-medium">New Institutions</p>
                        </div>
                        <p className="text-lg font-bold">2</p>
                    </div>
                     <div className="flex items-center">
                        <UserSquare className="h-6 w-6 text-muted-foreground" />
                        <div className="ml-4 flex-1">
                            <p className="text-sm font-medium">New Indie Instructors</p>
                        </div>
                        <p className="text-lg font-bold">18</p>
                    </div>
                    <div className="flex items-center">
                        <GraduationCap className="h-6 w-6 text-muted-foreground" />
                        <div className="ml-4 flex-1">
                            <p className="text-sm font-medium">New Student Sales</p>
                        </div>
                        <p className="text-lg font-bold">241</p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Quick Access</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <QuickLink
                        href="/superadmin/admins"
                        title="Manage Admins"
                        description="Onboard and manage institutions"
                        icon={Building}
                    />
                    <QuickLink
                        href="/superadmin/users"
                        title="Global Users"
                        description="View all users on the platform"
                        icon={Users}
                    />
                     <QuickLink
                        href="/superadmin/reports"
                        title="Platform Reports"
                        description="Generate platform-wide analytics"
                        icon={BarChart}
                    />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
