
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Settings, Brush, Shield, Cpu, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ui/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function PlatformMgtPage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: 'Settings Saved',
      description: 'Global platform settings have been updated.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
          Platform Management
        </h2>
        <p className="mt-2 text-muted-foreground">
          Configure global settings for the entire Academix platform.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brush className="h-5 w-5" />
              Global Branding
            </CardTitle>
            <CardDescription>
              Set the default branding for the platform.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="platform-name">Platform Name</Label>
              <Input id="platform-name" defaultValue="Academix" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="primary-color">Default Primary Color</Label>
              <Input
                id="primary-color"
                type="color"
                defaultValue="#000000"
                className="w-24 h-10 p-1"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Global Security
            </CardTitle>
            <CardDescription>
              Manage platform-wide security settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label htmlFor="sso-enforced">Enforce SSO</Label>
                <p className="text-xs text-muted-foreground">
                  Force all institutions to use SSO.
                </p>
              </div>
              <Switch id="sso-enforced" />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label htmlFor="2fa-required">Require 2FA</Label>
                <p className="text-xs text-muted-foreground">
                  Require two-factor authentication for all users.
                </p>
              </div>
              <Switch id="2fa-required" />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              Integrations
            </CardTitle>
            <CardDescription>
              Manage third-party integrations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="analytics-provider">Analytics Provider</Label>
              <Select>
                <SelectTrigger id="analytics-provider">
                  <SelectValue placeholder="Select a provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="google">Google Analytics</SelectItem>
                  <SelectItem value="plausible">Plausible</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="analytics-id">Provider ID</Label>
              <Input
                id="analytics-id"
                placeholder="e.g., G-XXXXXXXXXX"
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="flex justify-end">
        <Button size="lg" onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" /> Save Global Settings
        </Button>
      </div>
    </div>
  );
}
