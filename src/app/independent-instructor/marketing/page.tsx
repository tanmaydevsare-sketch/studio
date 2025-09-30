
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Ticket, Megaphone, PlusCircle, Trash2, Copy, Percent } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const initialCoupons = [
    { code: 'SUMMER25', discount: '25%', status: 'Active', redemptions: 42, course: 'All Courses' },
    { code: 'JSMASTER10', discount: '$10 off', status: 'Active', redemptions: 15, course: 'Advanced JavaScript' },
    { code: 'WELCOME50', discount: '50%', status: 'Expired', redemptions: 152, course: 'All Courses' },
];

export default function MarketingPage() {
  const { toast } = useToast();
  const [coupons, setCoupons] = useState(initialCoupons);
  const [isCouponDialogOpen, setCouponDialogOpen] = useState(false);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: 'Copied!', description: `Coupon code "${code}" copied to clipboard.` });
  };
  
  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const audience = formData.get('promo-audience');
    const message = formData.get('promo-message');

    if (!audience || !message) {
         toast({
            variant: 'destructive',
            title: 'Missing fields',
            description: 'Please select an audience and write a message.',
        });
        return;
    }

    toast({ title: 'Announcement Sent!', description: 'Your promotional message has been sent to the selected audience.' });
  }

  const handleCreateCoupon = (e: React.FormEvent) => {
      e.preventDefault();
      const formData = new FormData(e.target as HTMLFormElement);
      const code = formData.get('coupon-code') as string;
      const discountType = formData.get('discount-type') as string;
      const discountValue = formData.get('discount-value') as string;
      const course = formData.get('coupon-course') as string;
      
      if (!code || !discountType || !discountValue) {
           toast({
                variant: 'destructive',
                title: 'Missing fields',
                description: 'Please fill out all required coupon fields.',
            });
            return;
      }

      const newCoupon = {
          code: code.toUpperCase(),
          discount: discountType === 'percentage' ? `${discountValue}%` : `$${discountValue} off`,
          status: 'Active',
          redemptions: 0,
          course: course || 'All Courses'
      }

      setCoupons(prev => [newCoupon, ...prev]);
      setCouponDialogOpen(false);
       toast({
          title: 'Coupon Created!',
          description: `Coupon "${newCoupon.code}" is now active.`,
      });
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Marketing Hub</h2>
        <p className="mt-2 text-muted-foreground">
          Promote your courses and grow your audience with coupons and announcements.
        </p>
      </div>

       <Tabs defaultValue="coupons" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="coupons"><Ticket className="mr-2 h-4 w-4" /> Coupons</TabsTrigger>
                <TabsTrigger value="announcements"><Megaphone className="mr-2 h-4 w-4" /> Announcements</TabsTrigger>
            </TabsList>
            <TabsContent value="coupons" className="mt-6">
                <Card>
                    <CardHeader className="flex-row justify-between items-center">
                        <div>
                            <CardTitle>Discount Coupons</CardTitle>
                            <CardDescription>Create and manage coupon codes to boost sales.</CardDescription>
                        </div>
                        <Dialog open={isCouponDialogOpen} onOpenChange={setCouponDialogOpen}>
                            <DialogTrigger asChild>
                                <Button><PlusCircle className="mr-2 h-4 w-4" /> Create Coupon</Button>
                            </DialogTrigger>
                             <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Create New Coupon</DialogTitle>
                                </DialogHeader>
                                <form id="coupon-form" onSubmit={handleCreateCoupon}>
                                <div className="grid gap-4 py-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="coupon-code">Coupon Code</Label>
                                        <Input id="coupon-code" name="coupon-code" placeholder="e.g., LAUNCH25" />
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div className="space-y-2 col-span-1">
                                            <Label htmlFor="discount-type">Type</Label>
                                            <Select name="discount-type">
                                                <SelectTrigger id="discount-type">
                                                    <SelectValue placeholder="Type"/>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="percentage">Percentage</SelectItem>
                                                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                         <div className="space-y-2 col-span-2">
                                            <Label htmlFor="discount-value">Value</Label>
                                            <Input id="discount-value" name="discount-value" type="number" placeholder="e.g., 25 or 10.00" />
                                        </div>
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="coupon-course">Applicable Course (Optional)</Label>
                                        <Select name="coupon-course">
                                            <SelectTrigger id="coupon-course">
                                                <SelectValue placeholder="All Courses"/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">All Courses</SelectItem>
                                                <SelectItem value="intro-to-web-dev">Intro to Web Dev</SelectItem>
                                                <SelectItem value="advanced-javascript">Advanced JavaScript</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                </form>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setCouponDialogOpen(false)}>Cancel</Button>
                                    <Button type="submit" form="coupon-form">Create</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Code</TableHead>
                                    <TableHead>Discount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Redemptions</TableHead>
                                    <TableHead>Course</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {coupons.map(coupon => (
                                    <TableRow key={coupon.code}>
                                        <TableCell className="font-medium">{coupon.code}</TableCell>
                                        <TableCell>{coupon.discount}</TableCell>
                                        <TableCell>
                                            <Badge variant={coupon.status === 'Active' ? 'default' : 'secondary'}>{coupon.status}</Badge>
                                        </TableCell>
                                        <TableCell>{coupon.redemptions}</TableCell>
                                        <TableCell>{coupon.course}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleCopyCode(coupon.code)}><Copy className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" /></Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="announcements" className="mt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Promotional Announcements</CardTitle>
                        <CardDescription>Send a promotional message to your existing students or followers.</CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSendAnnouncement}>
                    <CardContent className="space-y-6">
                        <div>
                            <Label htmlFor="promo-audience">Target Audience</Label>
                             <Select name="promo-audience">
                                <SelectTrigger id="promo-audience">
                                    <SelectValue placeholder="Select audience..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Students</SelectItem>
                                    <SelectItem value="web-dev-students">Students of "Intro to Web Dev"</SelectItem>
                                    <SelectItem value="js-students">Students of "Advanced JavaScript"</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="promo-subject">Subject</Label>
                            <Input name="promo-subject" id="promo-subject" placeholder="e.g., New Course Alert! 25% Off!" />
                        </div>
                        <div>
                            <Label htmlFor="promo-message">Message</Label>
                            <Textarea name="promo-message" id="promo-message" placeholder="Type your promotional message here..." className="min-h-[150px]" />
                        </div>
                        <Button type="submit" size="lg">Send Announcement</Button>
                    </CardContent>
                    </form>
                </Card>
            </TabsContent>
        </Tabs>
    </div>
  );
}
