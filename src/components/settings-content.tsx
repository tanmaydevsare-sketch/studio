
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Palette, Shield } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ThemeToggle } from '@/components/theme-toggle';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { useState, useEffect } from 'react';

export function SettingsContent() {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    setRole(storedRole);
  }, []);

  const content = (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Settings</h2>
        <p className="mt-2 text-muted-foreground">
          Manage your account and notification settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-6 w-6" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-xs text-muted-foreground">
                Receive emails about course updates and announcements.
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="space-y-0.5">
              <Label>Push Notifications</Label>
              <p className="text-xs text-muted-foreground">
                Get push notifications for important events.
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-6 w-6" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-3">
                 <div className="space-y-0.5">
                    <Label>Theme</Label>
                    <p className="text-xs text-muted-foreground">
                        Choose between light, dark, or system theme.
                    </p>
                 </div>
                <ThemeToggle />
            </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-6 w-6" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
           <Button>Change Password</Button>
            <p className="text-sm text-muted-foreground">
              It's a good practice to use a strong password that you're not using elsewhere.
            </p>
        </CardContent>
      </Card>
    </div>
  );

  if (role === 'Staff') {
    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Settings</DialogTitle>
                <DialogDescription>
                    Manage your account and notification settings.
                </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
                 <div className="flex items-center justify-between rounded-lg border p-3">
                    <div className="space-y-0.5">
                        <Label>Email Notifications</Label>
                    </div>
                    <Switch defaultChecked />
                </div>
                 <div className="flex items-center justify-between rounded-lg border p-3">
                    <div className="space-y-0.5">
                        <Label>Theme</Label>
                    </div>
                    <ThemeToggle />
                </div>
            </div>
        </DialogContent>
    );
  }

  return content;
}
