

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookCheck, CircleDotDashed, Verified } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { CertificateDesigner } from '@/components/certificate-designer';

const submissions = [
  { student: "Alice Johnson", course: "Intro to Web Dev", assignment: "HTML Final Project", submitted: "2 hours ago" },
  { student: "Bob Williams", course: "Advanced JavaScript", assignment: "Promise Chain Exercise", submitted: "Yesterday" },
  { student: "Charlie Brown", course: "Intro to Web Dev", assignment: "CSS Box Model HW", submitted: "3 days ago" },
];

export default function GradingPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Grading & Certificates</h2>
          <p className="mt-2 text-muted-foreground">
            A unified hub for all grading tasks and certificate management.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
             <Button>Certificate Designer</Button>
          </DialogTrigger>
          <DialogContent className="max-w-7xl h-[95vh]">
              <CertificateDesigner />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="queue" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="queue">
            <BookCheck className="mr-2 h-4 w-4" />
            Submission Queue
          </TabsTrigger>
          <TabsTrigger value="gradebook">
            <CircleDotDashed className="mr-2 h-4 w-4" />
            Gradebook
          </TabsTrigger>
          <TabsTrigger value="certificates">
            <Verified className="mr-2 h-4 w-4" />
            Certificate Management
          </TabsTrigger>
        </TabsList>
        <TabsContent value="queue" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Submission Queue</CardTitle>
              <CardDescription>
                A centralized list of all pending student submissions that require manual grading.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {submissions.map((sub, i) => (
                  <div key={i} className="border p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg">{sub.assignment}</h3>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">{sub.student}</span> in <span className="italic">{sub.course}</span>
                      </p>
                       <p className="text-xs text-muted-foreground">Submitted: {sub.submitted}</p>
                    </div>
                    <Button>Grade Now</Button>
                  </div>
                ))}
                {submissions.length === 0 && (
                    <p className="text-center py-10 text-muted-foreground">No submissions to grade.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="gradebook" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Gradebook</CardTitle>
               <CardDescription>
                Overview of grade distribution across all courses.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">A gradebook overview will be displayed here.</p>
               <Button variant="outline" className="mt-4">View Gradebook</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="certificates" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Certificate Management</CardTitle>
               <CardDescription>
                Track and issue course completion certificates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Certificate management tools will be displayed here.</p>
              <Button variant="outline" className="mt-4">Manage Certificates</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
