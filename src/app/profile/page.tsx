
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Edit, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
    const router = useRouter();
    const [role, setRole] = useState<string | null>(null);
    const [name, setName] = useState('Academix User');
    const [email, setEmail] = useState('');

    useEffect(() => {
        const storedRole = localStorage.getItem('userRole');
        setRole(storedRole);
        if (storedRole) {
            setEmail(`${storedRole.toLowerCase().replace(/\s/g, '.')}@academix.com`);
        }
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Button variant="outline" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>
            <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Profile</h2>
                <p className="mt-2 text-muted-foreground">
                    View and manage your account details and settings.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        <Avatar className="h-24 w-24 border-4 border-background">
                            <AvatarImage src="https://picsum.photos/seed/user-avatar/200/200" alt={name} />
                            <AvatarFallback><User className="h-10 w-10" /></AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <CardTitle className="text-3xl font-heading">{name}</CardTitle>
                            <CardDescription className="mt-1 text-lg">{role}</CardDescription>
                        </div>
                        <Button variant="outline">
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Profile
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Separator className="my-6" />
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" value={name} onChange={e => setName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" value={email} disabled />
                        </div>
                        <div className="space-y-2">
                            <Label>Role</Label>
                            <Input value={role || 'N/A'} disabled />
                        </div>
                         <div className="pt-4 flex justify-end">
                            <Button>Save Changes</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
