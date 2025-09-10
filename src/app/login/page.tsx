'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        // In a real app, you would validate credentials here.
        // We'll simulate fetching the user's role from our mock database.
        const mockUserDatabase: {[email: string]: string} = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        
        const role = mockUserDatabase[email];

        if (role) {
            localStorage.setItem('userRole', role);
            toast({
                title: 'Login Successful',
                description: `Logged in as ${role}. Redirecting to dashboard...`,
            });
            router.push('/dashboard');
        } else {
             // For demo purposes, we can have default roles if the user is not found
            const mockUserRoles: { [email: string]: string } = {
                'student@academix.com': 'Student',
                'instructor@academix.com': 'Instructor',
                'admin@academix.com': 'Admin',
                'superadmin@academix.com': 'Superadmin',
                'client@academix.com': 'Client',
                'independent-instructor@academix.com': 'Independent Instructor',
                'independent-student@academix.com': 'Independent Student',
                'parent@academix.com': 'Parent',
                'staff@academix.com': 'Staff',
                'support@academix.com': 'Technical Support',
            };
            const demoRole = mockUserRoles[email];
            if(demoRole) {
                localStorage.setItem('userRole', demoRole);
                toast({
                    title: 'Login Successful',
                    description: `Logged in as ${demoRole}. Redirecting to dashboard...`,
                });
                router.push('/dashboard');
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Login Failed',
                    description: `No user found with that email. Please sign up.`,
                });
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <LogIn className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-heading">Welcome Back</CardTitle>
                    <CardDescription>
                        Enter your credentials to access your account. For demo, you can use any password with the following emails: student@academix.com, instructor@academix.com, admin@academix.com, etc.
                    </CardDescription>
                </CardHeader>
                <CardContent>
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
                    </div>
                    <Button onClick={handleLogin} className="w-full mt-6" size="lg" disabled={!email || !password}>
                        <LogIn className="mr-2 h-5 w-5" />
                        Login
                    </Button>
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
