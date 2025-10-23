
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, UserPlus, BookUp } from 'lucide-react';
import { StudentDirectoryTab } from '@/components/staff-tabs/student-directory-tab';
import { EnrollmentsTab } from '@/components/staff-tabs/enrollments-tab';
import { TicketsTab } from '@/components/staff-tabs/tickets-tab';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ViewType = 'directory' | 'enrollments' | 'tickets';

export default function StaffDashboardPage() {
  const [currentView, setCurrentView] = useState<ViewType>('directory');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'directory':
        return <StudentDirectoryTab />;
      case 'enrollments':
        return <EnrollmentsTab />;
      case 'tickets':
        return <TicketsTab />;
      default:
        return null;
    }
  };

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
                    <div className="text-2xl font-bold">1,262</div>
                    <p className="text-xs text-muted-foreground">in the institution</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New Students (Month)</CardTitle>
                    <UserPlus className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+64</div>
                    <p className="text-xs text-muted-foreground">in the last 30 days</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Recent Enrollments</CardTitle>
                    <BookUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+128</div>
                    <p className="text-xs text-muted-foreground">in the last 7 days</p>
                </CardContent>
            </Card>
       </div>
       
        <div>
            <div className="mb-4">
                <Select value={currentView} onValueChange={(value) => setCurrentView(value as ViewType)}>
                    <SelectTrigger className="w-full sm:w-[280px]">
                        <SelectValue placeholder="Select a view..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="directory">Student Directory</SelectItem>
                        <SelectItem value="enrollments">Enrollments</SelectItem>
                        <SelectItem value="tickets">Support Tickets</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            {renderCurrentView()}
        </div>
    </div>
  );
}
