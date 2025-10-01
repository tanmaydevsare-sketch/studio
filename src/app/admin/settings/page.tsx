
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Settings, Brush, Shield, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import Image from 'next/image';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Institution Settings</h2>
        <p className="mt-2 text-muted-foreground">
          Manage branding, security, and other settings for your institution.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brush className="h-5 w-5" />
                Branding
              </CardTitle>
              <CardDescription>Customize the look and feel of your institution's pages.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="institution-name">Institution Name</Label>
                    <Input id="institution-name" defaultValue="My University" />
                </div>
                <div className="space-y-2">
                    <Label>Institution Logo</Label>
                     <div className="flex items-center gap-4">
                        <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center">
                             <Image src="https://picsum.photos/seed/university-logo/100/100" alt="Logo" width={96} height={96} className="object-contain" />
                        </div>
                        <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Change Logo</Button>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Primary Color</Label>
                    <Input type="color" defaultValue="#1E40AF" />
                </div>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security
              </CardTitle>
              <CardDescription>Manage security settings like single sign-on (SSO).</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="sso-switch">Enable SSO</Label>
                        <p className="text-xs text-muted-foreground">Allow users to log in via your identity provider.</p>
                    </div>
                    <Switch id="sso-switch" />
                </div>
                 <div className="space-y-2">
                    <Label>SSO Provider Metadata URL</Label>
                    <Input placeholder="https://idp.example.com/metadata" />
                </div>
            </CardContent>
        </Card>
      </div>
      <div className="flex justify-end">
        <Button size="lg">Save Settings</Button>
      </div>
    </div>
  );
}
