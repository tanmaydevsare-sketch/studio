
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, UserPlus, BookUp, Folder, UserCheck, Ticket } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StudentDirectoryTab } from '@/components/staff-tabs/student-directory-tab';
import { EnrollmentsTab } from '@/components/staff-tabs/enrollments-tab';
import { TicketsTab } from '@/components/staff-tabs/tickets-tab';

export default function StaffDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Staff Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome! Access your administrative tools from here.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1,250</div>
                    <p className="text-xs text-muted-foreground">in the institution</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Students (Month)</CardTitle>
                    <UserPlus className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+52</div>
                    <p className="text-xs text-muted-foreground">in the last 30 days</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Recent Enrollments</CardTitle>
                    <BookUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+120</div>
                    <p className="text-xs text-muted-foreground">in the last 7 days</p>
                </CardContent>
            </Card>
       </div>
       
        <Tabs defaultValue="directory" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="directory">
                <Folder className="mr-2 h-4 w-4" />
                Student Directory
              </TabsTrigger>
              <TabsTrigger value="enrollments">
                <UserCheck className="mr-2 h-4 w-4" />
                Enrollments
              </TabsTrigger>
               <TabsTrigger value="tickets">
                <Ticket className="mr-2 h-4 w-4" />
                Support Tickets
              </TabsTrigger>
            </TabsList>
            <TabsContent value="directory" className="mt-6">
              <StudentDirectoryTab />
            </TabsContent>
            <TabsContent value="enrollments" className="mt-6">
                <EnrollmentsTab />
            </TabsContent>
            <TabsContent value="tickets" className="mt-6">
                <TicketsTab />
            </TabsContent>
          </Tabs>

    </div>
  );
}
