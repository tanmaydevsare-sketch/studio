
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Briefcase, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench, ArrowRight, LogIn } from 'lucide-react';
import Link from 'next/link';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const roles = [
    { name: 'Superadmin', href: '/superadmin/login', icon: Shield, description: 'Platform Owner' },
    { name: 'Client', href: '/client/login', icon: Briefcase, description: 'Reseller' },
    { name: 'Admin', href: '/admin/login', icon: Building, description: 'Institution Manager' },
    { name: 'Instructor', href: '/instructor/login', icon: User, description: 'Teacher/Trainer' },
    { name: 'Independent Instructor', href: '/independent-instructor/login', icon: UserSquare, description: 'Solo Creator' },
    { name: 'Student', href: '/student/login', icon: GraduationCap, description: 'Institutional Learner' },
    { name: 'Independent Student', href: '/independent-student/login', icon: Contact, description: 'Public Learner' },
    { name: 'Parent', href: '/parent/login', icon: HeartHandshake, description: 'Guardian' },
    { name: 'Staff', href: '/staff/login', icon: Users, description: 'Administrative Support' },
    { name: 'Technical Support', href: '/technical-support/login', icon: Wrench, description: 'Platform Support' },
];

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleGeneralLogin = () => {
        const mockUserDatabase: {[email: string]: string} = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        const userRole = mockUserDatabase[email];

        if (userRole) {
            localStorage.setItem('userRole', userRole);
            toast({
                title: 'Login Successful',
                description: `Logged in as ${userRole}. Redirecting to dashboard...`,
            });
            router.push('/dashboard');
        } else {
            toast({
                variant: 'destructive',
                title: 'Login Failed',
                description: 'User not found. Please sign up or use a role-specific portal.',
            });
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
            <div className="w-full max-w-4xl">
                <Card className="mb-8">
                     <CardHeader className="text-center">
                        <div className="flex justify-center mb-4">
                            <GraduationCap className="h-12 w-12 text-primary" />
                        </div>
                        <CardTitle className="text-3xl font-heading">Welcome to Academix</CardTitle>
                        <CardDescription>
                            Enter your credentials below or select your role to log in.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="max-w-md mx-auto">
                            <div className="space-y-4">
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
                                <Button onClick={handleGeneralLogin} className="w-full mt-2" size="lg" disabled={!email || !password}>
                                    <LogIn className="mr-2 h-5 w-5" />
                                    Login
                                </Button>
                            </div>
                            <div className="mt-4 text-center text-sm">
                                Don't have an account?{' '}
                                <Link href="/signup" className="underline font-semibold">
                                    Sign up here
                                </Link>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                
                <div className="text-center my-6">
                    <p className="text-muted-foreground">Or, log in via a specific role portal:</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                    {roles.map(role => {
                        const Icon = role.icon;
                        return (
                            <Link href={role.href} key={role.name} className="group">
                                 <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-transform">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div className='flex items-center gap-4'>
                                            <Icon className="h-8 w-8 text-primary" />
                                            <div className="flex flex-col">
                                                <p className="font-semibold">{role.name}</p>
                                                <p className="text-sm text-muted-foreground">{role.description}</p>
                                            </div>
                                        </div>
                                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </CardContent>
                                </Card>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
