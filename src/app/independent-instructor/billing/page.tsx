
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, Download, Banknote, Landmark, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 2340 },
  { month: 'Feb', revenue: 1890 },
  { month: 'Mar', revenue: 2890 },
  { month: 'Apr', revenue: 2500 },
  { month: 'May', revenue: 3120 },
  { month: 'Jun', revenue: 3500 },
];

const sales = [
  { id: 'SALE001', course: 'Advanced JavaScript', date: '2024-06-15', amount: '$49.99', status: 'Cleared' },
  { id: 'SALE002', course: 'Intro to Web Dev', date: '2024-06-14', amount: '$29.99', status: 'Cleared' },
  { id: 'SALE003', course: 'UX Design Fundamentals', date: '2024-06-14', amount: '$19.99', status: 'Pending' },
  { id: 'SALE004', course: 'Advanced JavaScript', date: '2024-06-13', amount: '$49.99', status: 'Cleared' },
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
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Payouts & Revenue</h2>
        <p className="mt-2 text-muted-foreground">
          Manage your payouts, payment settings, and view sales history.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$12,408.00</div>
                    <p className="text-xs text-muted-foreground">Lifetime earnings</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Next Payout</CardTitle>
                    <Banknote className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$3,500.00</div>
                    <p className="text-xs text-muted-foreground">Scheduled for July 1, 2024</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Payout Method</CardTitle>
                    <Landmark className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">Bank Transfer</div>
                    <p className="text-xs text-muted-foreground">...ending in 1234</p>
                </CardContent>
            </Card>
       </div>

        <Card>
            <CardHeader>
                <CardTitle>Monthly Revenue</CardTitle>
                <CardDescription>Your revenue for the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="w-full h-[300px]">
                    <BarChart data={revenueData}>
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>

      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
            <div>
                <CardTitle>Recent Sales</CardTitle>
                <CardDescription>A log of your most recent course sales.</CardDescription>
            </div>
            <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export History</Button>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sales.map(sale => (
                         <TableRow key={sale.id}>
                            <TableCell className="font-mono text-xs">{sale.id}</TableCell>
                            <TableCell>{sale.course}</TableCell>
                            <TableCell>{sale.date}</TableCell>
                            <TableCell>
                                <Badge variant={sale.status === 'Cleared' ? 'default' : 'secondary'}>{sale.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium">{sale.amount}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
        <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Subscription Management
            </CardTitle>
            <CardDescription>Manage your plan and payment method for the Academix platform.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
             <div className="p-4 border rounded-lg flex flex-col sm:flex-row justify-between items-start gap-4">
                <div>
                    <h4 className="font-semibold">Creator Pro Plan</h4>
                    <p className="text-sm text-muted-foreground">$29.99 / month</p>
                    <p className="text-xs text-muted-foreground mt-1">Next payment on July 15, 2024</p>
                </div>
                <div className="flex gap-2">
                     <Button variant="outline">Update Payment</Button>
                     <Button>Change Plan</Button>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
