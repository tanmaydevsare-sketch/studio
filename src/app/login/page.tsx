
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from '@/components/ui/select';
import { LogIn, UserPlus, Shield, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const institutionalRoles = [
    { name: 'Admin', title: 'Institution Manager', icon: Building, path: '/admin/dashboard' },
    { name: 'Instructor', title: 'Teacher/Trainer', icon: User, path: '/instructor/dashboard' },
    { name: 'Student', title: 'Institutional Learner', icon: GraduationCap, path: '/dashboard' },
    { name: 'Parent', title: 'Guardian', icon: HeartHandshake, path: '/parent/dashboard' },
    { name: 'Staff', title: 'Administrative Support', icon: Users, path: '/staff/dashboard' },
];

const independentRoles = [
    { name: 'Independent Instructor', title: 'Solo Creator', icon: UserSquare, path: '/independent-instructor/dashboard' },
    { name: 'Independent Student', title: 'Public Learner', icon: Contact, path: '/courses' },
];

const superadminRole = { name: 'Superadmin', title: 'Platform Owner', icon: Shield, path: '/superadmin/dashboard' };

const allRoles = [...institutionalRoles, ...independentRoles, superadminRole];

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('');

    const handleRoleChange = (roleName: string) => {
        setSelectedRole(roleName);
        if (roleName) {
            const roleInfo = allRoles.find(r => r.name === roleName);
            if (roleInfo) {
                const demoEmail = `${roleInfo.name.toLowerCase().replace(/\s/g, '.')}@academix.com`;
                setEmail(demoEmail);
                setPassword('password'); // Set a default demo password
            }
        } else {
            setEmail('');
            setPassword('');
        }
    };

    const handleLogin = () => {
        if (!selectedRole) {
            toast({ variant: 'destructive', title: 'Login Failed', description: 'Please select a role.'});
            return;
        }

        const roleInfo = allRoles.find(r => r.name === selectedRole);
        if (!roleInfo) {
            toast({ variant: 'destructive', title: 'Login Failed', description: 'Invalid role selected.'});
            return;
        }

        // In a real app, you would have proper authentication.
        // This is a simulation for demo purposes.
        localStorage.setItem('userRole', selectedRole);

        toast({
            title: `Logged in as ${selectedRole}`,
            description: `Redirecting to your dashboard...`,
        });
        
        router.push(roleInfo.path);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <GraduationCap className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-heading">Welcome Back!</CardTitle>
                    <CardDescription>
                        Enter your credentials and select your role to log in.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="role">Select Your Role (for Demo)</Label>
                             <Select onValueChange={handleRoleChange} value={selectedRole}>
                                <SelectTrigger id="role" className="w-full">
                                    <SelectValue placeholder="Select a role to autofill demo creds..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Institutional Users</SelectLabel>
                                        {institutionalRoles.map(role => {
                                            const Icon = role.icon;
                                            return <SelectItem key={role.name} value={role.name}><div className="flex items-center gap-3"><Icon className="h-5 w-5 text-muted-foreground" /><span>{role.name} ({role.title})</span></div></SelectItem>
                                        })}
                                    </SelectGroup>
                                    <SelectGroup>
                                        <SelectLabel>Independent Users</SelectLabel>
                                        {independentRoles.map(role => {
                                            const Icon = role.icon;
                                            return <SelectItem key={role.name} value={role.name}><div className="flex items-center gap-3"><Icon className="h-5 w-5 text-muted-foreground" /><span>{role.name} ({role.title})</span></div></SelectItem>
                                        })}
                                    </SelectGroup>
                                    <SelectGroup>
                                        <SelectLabel>Platform Management</SelectLabel>
                                         <SelectItem key={superadminRole.name} value={superadminRole.name}><div className="flex items-center gap-3"><Shield className="h-5 w-5 text-muted-foreground" /><span>{superadminRole.name} ({superadminRole.title})</span></div></SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input 
                                id="email" 
                                type="email" 
                                placeholder="name@example.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input 
                                id="password" 
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                            />
                        </div>
                    </div>
                    <Button onClick={handleLogin} className="w-full mt-6" size="lg" disabled={!email || !password || !selectedRole}>
                        <LogIn className="mr-2 h-5 w-5" />
                        Login
                    </Button>
                    <div className="mt-4 text-center text-sm">
                        Don't have an account?{' '}
                        <Link href="/signup" className="underline">
                            Sign up here
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
