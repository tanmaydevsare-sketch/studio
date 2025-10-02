
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, PlusCircle, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const subscriptionPlans = [
    { id: 'plan-1', name: 'Institution: Enterprise', price: '$5,000/month', userType: 'Admin' },
    { id: 'plan-2', name: 'Creator Pro', price: '$49/month', userType: 'Independent Instructor' },
    { id: 'plan-3', name: 'Single Course Purchase', price: 'Varies', userType: 'Independent Student' },
];

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Billing & Subscriptions</h2>
        <p className="mt-2 text-muted-foreground">
          Create and manage subscription plans for all user types on the platform.
        </p>
      </div>
      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-6 w-6" />
            Subscription Plans
          </CardTitle>
           <Button><PlusCircle className="mr-2 h-4 w-4" />Create New Plan</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Plan Name</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>User Type</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {subscriptionPlans.map(plan => (
                    <TableRow key={plan.id}>
                        <TableCell className="font-medium">{plan.name}</TableCell>
                        <TableCell>{plan.price}</TableCell>
                        <TableCell>{plan.userType}</TableCell>
                        <TableCell className="text-right">
                             <Button variant="outline" size="sm" className="mr-2"><Edit className="mr-2 h-4 w-4" />Edit</Button>
                             <Button variant="destructive" size="sm"><Trash2 className="mr-2 h-4 w-4" />Delete</Button>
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
