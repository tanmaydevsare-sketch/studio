
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LiveClassActions } from '@/components/live-class-actions';

export default function LiveClassesPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Live Classes</h2>
           <p className="mt-2 text-muted-foreground">
              Schedule new sessions, and review your past sessions and manage recordings.
            </p>
        </div>
        <div className="flex gap-2">
            <LiveClassActions />
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Live Class Management</CardTitle>
          <CardDescription>
            Use the "Live Classes" button in the header to schedule, start, or view your sessions. 
            This page is a placeholder for future detailed management features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-10 border-dashed border-2 rounded-lg">
            <p className="text-muted-foreground">All live class actions are now in the header dropdown.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
