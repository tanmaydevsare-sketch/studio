
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LogIn, UserPlus, Shield, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench } from 'lucide-react';

const roles = [
    { name: 'Superadmin', title: 'Platform Owner', icon: Shield },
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
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('');

    const handleRoleChange = (roleName: string) => {
        setSelectedRole(roleName);
        if (roleName) {
            const roleInfo = roles.find(r => r.name === roleName);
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
            alert('Login Failed: Please select a role.');
            return;
        }

        const mockUserDatabase: {[email: string]: string} = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        const registeredRole = mockUserDatabase[email];
        
        // Demo mode: also allow role-based demo email
        const roleInfo = roles.find(r => r.name === selectedRole);
        const demoEmail = `${roleInfo?.name.toLowerCase().replace(/\s/g, '.')}@academix.com`;
        
        let loginRole = '';
        let isDemo = false;

        if (registeredRole) {
            if (registeredRole !== selectedRole) {
                alert(`Login Failed: This account is for a ${registeredRole}. Please select the correct role.`);
                return;
            }
            loginRole = registeredRole;
        } else if (email === demoEmail) {
            loginRole = selectedRole;
            isDemo = true;
        } else {
             alert('Login Failed: User not found. Please sign up or use a demo email for the selected role.');
            return;
        }

        localStorage.setItem('userRole', loginRole);
        alert(`Login Successful. Logged in as ${loginRole}${isDemo ? ' (Demo)' : ''}. Redirecting to dashboard...`);
        
        switch (loginRole) {
            case 'Instructor':
            case 'Independent Instructor':
                router.push('/instructor/dashboard');
                break;
            case 'Superadmin':
                router.push('/superadmin/dashboard');
                break;
            case 'Admin':
                router.push('/admin/dashboard');
                break;
            case 'Parent':
                router.push('/parent/dashboard');
                break;
            case 'Staff':
                router.push('/staff/dashboard');
                break;
            case 'Technical Support':
                router.push('/support/tickets');
                break;
            case 'Independent Student':
                router.push('/courses');
                break;
            case 'Student':
            default:
                router.push('/dashboard');
                break;
        }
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
                                    {roles.map(role => {
                                        const Icon = role.icon;
                                        return (
                                            <SelectItem key={role.name} value={role.name} onSelect={(e: Event) => e.stopPropagation()}>
                                                <div className="flex items-center gap-3">
                                                    <Icon className="h-5 w-5 text-muted-foreground" />
                                                    <span>{role.name} ({role.title})</span>
                                                </div>
                                            </SelectItem>
                                        )
                                    })}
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
