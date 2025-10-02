
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, Download, Banknote, Landmark, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 12340 },
  { month: 'Feb', revenue: 10890 },
  { month: 'Mar', revenue: 15890 },
  { month: 'Apr', revenue: 14500 },
  { month: 'May', revenue: 16120 },
  { month: 'Jun', revenue: 18500 },
];

const sales = [
  { id: 'SALE001', institution: 'Northwood University', date: '2024-06-15', amount: '$5,000.00', status: 'Paid' },
  { id: 'SALE002', institution: 'Southlake College', date: '2024-06-14', amount: '$5,000.00', status: 'Paid' },
  { id: 'SALE003', institution: 'Westfield Academy', date: '2024-06-14', amount: '$4,500.00', status: 'Pending' },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--primary))",
  },
};

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Reseller Billing</h2>
        <p className="mt-2 text-muted-foreground">
          View your revenue share, payment history, and manage payout settings.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$88,240.00</div>
                    <p className="text-xs text-muted-foreground">Lifetime revenue share</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Next Payout</CardTitle>
                    <Banknote className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$18,500.00</div>
                    <p className="text-xs text-muted-foreground">Scheduled for July 1, 2024</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Payout Method</CardTitle>
                        <Landmark className="h-4 w-4 text-muted-foreground" />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">Bank Transfer</div>
                    <p className="text-xs text-muted-foreground">...ending in 5678</p>
                    <Button variant="outline" size="sm" className="mt-2">Manage</Button>
                </CardContent>
            </Card>
       </div>

        <Card>
            <CardHeader>
                <CardTitle>Monthly Revenue</CardTitle>
                <CardDescription>Your revenue share for the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="w-full h-[300px]">
                    <BarChart data={revenueData}>
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>

      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
            <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>A log of your most recent institution sales.</CardDescription>
            </div>
            <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export History</Button>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Institution</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sales.map(sale => (
                         <TableRow key={sale.id}>
                            <TableCell className="font-mono text-xs">{sale.id}</TableCell>
                            <TableCell>{sale.institution}</TableCell>
                            <TableCell>{sale.date}</TableCell>
                            <TableCell>
                                <Badge variant={sale.status === 'Paid' ? 'default' : 'secondary'}>{sale.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium">{sale.amount}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
