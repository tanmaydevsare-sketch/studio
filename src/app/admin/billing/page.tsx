
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, CreditCard, Users, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';

const invoices = [
    { id: 'INV-2024-006', date: '2024-06-01', amount: '$5,000.00', status: 'Paid' },
    { id: 'INV-2024-005', date: '2024-05-01', amount: '$5,000.00', status: 'Paid' },
    { id: 'INV-2024-004', date: '2024-04-01', amount: '$4,500.00', status: 'Paid' },
];

export default function BillingPage() {
  const [isManageSubOpen, setIsManageSubOpen] = React.useState(false);
  const [isAddSeatsOpen, setIsAddSeatsOpen] = React.useState(false);
  const [isUpdatePaymentOpen, setIsUpdatePaymentOpen] = React.useState(false);
  const { toast } = useToast();

  const handleAction = (title: string, description: string) => {
    toast({
      title: title,
      description: description,
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Billing</h2>
        <p className="mt-2 text-muted-foreground">
          Manage your institution's subscription and payment details.
        </p>
      </div>

       <div className="grid gap-6 md:grid-cols-3">
           <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Current Plan
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div>
                        <h4 className="font-semibold text-xl">Enterprise Plan</h4>
                        <p className="text-muted-foreground">$5,000 / month</p>
                    </div>
                     <Dialog open={isManageSubOpen} onOpenChange={setIsManageSubOpen}>
                        <DialogTrigger asChild>
                           <Button className="w-full">Manage Subscription</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Manage Subscription</DialogTitle>
                                <DialogDescription>This would typically redirect to a Stripe or other payment provider portal.</DialogDescription>
                            </DialogHeader>
                             <DialogFooter>
                                <Button variant="outline" onClick={() => setIsManageSubOpen(false)}>Close</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Licensed Users
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <div>
                        <h4 className="font-semibold text-xl">1,250 / 2,000</h4>
                        <p className="text-muted-foreground">Active users</p>
                    </div>
                     <Dialog open={isAddSeatsOpen} onOpenChange={setIsAddSeatsOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="w-full mt-4">Add More Seats</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add More Seats</DialogTitle>
                                <DialogDescription>Contact sales to add more licensed users to your plan.</DialogDescription>
                            </DialogHeader>
                             <DialogFooter>
                                <Button variant="outline" onClick={() => setIsAddSeatsOpen(false)}>Close</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5" />
                        Next Billing Date
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <div>
                        <h4 className="font-semibold text-xl">July 1, 2024</h4>
                        <p className="text-muted-foreground">Next invoice for $5,000.00</p>
                    </div>
                     <Dialog open={isUpdatePaymentOpen} onOpenChange={setIsUpdatePaymentOpen}>
                        <DialogTrigger asChild>
                            <Button variant="secondary" className="w-full mt-4">Update Payment Method</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Update Payment Method</DialogTitle>
                                <DialogDescription>This would integrate with a payment provider to securely update card details.</DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsUpdatePaymentOpen(false)}>Close</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
       </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-6 w-6" />
            Billing History
          </CardTitle>
          <CardDescription>Review your past invoices and payment history.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {invoices.map(invoice => (
                    <TableRow key={invoice.id}>
                        <TableCell className="font-medium">{invoice.id}</TableCell>
                        <TableCell>{invoice.date}</TableCell>
                        <TableCell>{invoice.amount}</TableCell>
                        <TableCell><Badge variant={invoice.status === 'Paid' ? 'default' : 'secondary'}>{invoice.status}</Badge></TableCell>
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm" onClick={() => handleAction('Downloading Invoice', `Invoice ${invoice.id} would be downloaded.`)}>
                                <Download className="mr-2 h-4 w-4" />
                                Download
                            </Button>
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
