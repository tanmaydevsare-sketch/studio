
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Settings, Brush, Shield, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import Image from 'next/image';
import { useToast } from '@/components/ui/use-toast';

// Function to convert hex to HSL string
function hexToHsl(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) {
        return '0 0% 0%'; // fallback to black
    }
    let r = parseInt(result[1], 16) / 255;
    let g = parseInt(result[2], 16) / 255;
    let b = parseInt(result[3], 16) / 255;

    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    
    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return `${h} ${s}% ${l}%`;
}


export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [primaryColor, setPrimaryColor] = useState('#1E40AF'); // Default color
  const [logoUrl, setLogoUrl] = useState('https://picsum.photos/seed/university-logo/100/100');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // When primaryColor state changes, update the CSS variable
    const hslValue = hexToHsl(primaryColor);
    document.documentElement.style.setProperty('--primary', hslValue);
  }, [primaryColor]);

  const handleLogoChangeClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (logoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(logoUrl);
      }
      const newLogoUrl = URL.createObjectURL(file);
      setLogoUrl(newLogoUrl);
    }
  };

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your branding and security settings have been updated.",
    });
  }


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
                             <Image src={logoUrl} alt="Logo" width={96} height={96} className="object-contain" />
                        </div>
                        <Button variant="outline" onClick={handleLogoChangeClick}><Upload className="mr-2 h-4 w-4" /> Change Logo</Button>
                        <Input 
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          className="hidden"
                          accept="image/png, image/jpeg, image/gif, image/svg+xml"
                        />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="primary-color">Primary Color</Label>
                    <Input id="primary-color" type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-24 h-10 p-1" />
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
        <Button size="lg" onClick={handleSave}>Save Settings</Button>
      </div>
    </div>
  );
}
