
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

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: 'Copied!', description: `Coupon code "${code}" copied to clipboard.` });
  };
  
  const handleSendAnnouncement = () => {
    toast({ title: 'Announcement Sent!', description: 'Your promotional message has been sent.' });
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
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button><PlusCircle className="mr-2 h-4 w-4" /> Create Coupon</Button>
                            </DialogTrigger>
                             <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Create New Coupon</DialogTitle>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                     {/* Coupon creation form would go here */}
                                     <p className="text-sm text-muted-foreground">A form for creating a new coupon would be here, with fields for code, discount type (percentage/fixed), value, and applicable courses.</p>
                                </div>
                                <DialogFooter>
                                    <Button variant="outline">Cancel</Button>
                                    <Button>Create</Button>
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
                    <CardContent className="space-y-6">
                        <div>
                            <Label htmlFor="promo-audience">Target Audience</Label>
                             <Select>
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
                            <Input id="promo-subject" placeholder="e.g., New Course Alert! 25% Off!" />
                        </div>
                        <div>
                            <Label htmlFor="promo-message">Message</Label>
                            <Textarea id="promo-message" placeholder="Type your promotional message here..." className="min-h-[150px]" />
                        </div>
                        <Button size="lg" onClick={handleSendAnnouncement}>Send Announcement</Button>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    </div>
  );
}
