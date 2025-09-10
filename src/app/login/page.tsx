'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, Briefcase, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench, LogIn } from 'lucide-react';
import type { ElementType } from 'react';

const roles: { name: string; title: string; icon: ElementType }[] = [
    { name: 'Superadmin', title: 'Platform Owner', icon: Shield },
    { name: 'Client', title: 'Reseller', icon: Briefcase },
    { name: 'Admin', title: 'Institution Manager', icon: Building },
    { name: 'Instructor', title: 'Teacher/Trainer', icon: User },
    { name: 'Independent Instructor', title: 'Solo Creator', icon: UserSquare },
    { name: 'Student', title: 'Institutional Learner', icon: GraduationCap },
    { name: 'Independent Student', title: 'Public Learner', icon: Contact },
    { name: 'Parent', title: 'Guardian', icon: HeartHandshake },
    { name: 'Staff', title: 'Administrative Support', icon: Users },
    { name: 'Technical Support', title: 'Platform Support', icon: Wrench },
];

export default function LoginPage() {
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const router = useRouter();

    const handleLogin = () => {
        // For now, we'll just redirect to the dashboard.
        // In a real app, you'd handle authentication here.
        if (selectedRole) {
            console.log(`Simulating login for: ${selectedRole}`);
            router.push('/dashboard');
        }
    };

    const RoleIcon = selectedRole ? roles.find(r => r.name === selectedRole)?.icon : LogIn;

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        {RoleIcon && <RoleIcon className="h-12 w-12 text-primary" />}
                    </div>
                    <CardTitle className="text-2xl font-headline">Select a Role to Login</CardTitle>
                    <CardDescription>
                        Choose a user role to simulate logging into the platform.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                         <Select onValueChange={setSelectedRole}>
                            <SelectTrigger className="w-full h-12 text-base">
                                <SelectValue placeholder="Select a role..." />
                            </SelectTrigger>
                            <SelectContent>
                                {roles.map(role => {
                                    const Icon = role.icon;
                                    return (
                                        <SelectItem key={role.name} value={role.name}>
                                            <div className="flex items-center gap-3">
                                                <Icon className="h-5 w-5 text-muted-foreground" />
                                                <div>
                                                    <p className="font-semibold">{role.name}</p>
                                                    <p className="text-xs text-muted-foreground">{role.title}</p>
                                                </div>
                                            </div>
                                        </SelectItem>
                                    )
                                })}
                            </SelectContent>
                        </Select>
                        <Button onClick={handleLogin} disabled={!selectedRole} className="w-full" size="lg">
                            <LogIn className="mr-2 h-5 w-5" />
                            Login as {selectedRole || '...'}
                        </Button>
                    </div>
                     <div className="mt-4 text-center text-sm">
                        Don't have an account?{' '}
                        <Link href="/signup" className="underline">
                            Sign up
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
