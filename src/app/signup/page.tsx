
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserPlus, Shield, Briefcase, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const roles = [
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

export default function SignupPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('');

    const handleSignup = () => {
        if (password !== confirmPassword) {
            toast({
                variant: 'destructive',
                title: 'Signup Failed',
                description: 'Passwords do not match.',
            });
            return;
        }

        if (!selectedRole) {
            toast({
                variant: 'destructive',
                title: 'Signup Failed',
                description: 'Please select a role.',
            });
            return;
        }
        
        // In a real app, you'd handle account creation here.
        // We can use localStorage to "remember" the user's role for the login simulation.
        // This is not a secure practice for a real application.
        const mockUserDatabase: {[email: string]: string} = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        if (mockUserDatabase[email]) {
            toast({
                variant: 'destructive',
                title: 'Signup Failed',
                description: 'An account with this email already exists.',
            });
            return;
        }

        mockUserDatabase[email] = selectedRole;
        localStorage.setItem('mockUsers', JSON.stringify(mockUserDatabase));

        toast({
            title: 'Signup Successful',
            description: 'Redirecting to login...',
        });
        
        // Redirect to the role selection login page
        router.push('/login');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <UserPlus className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-heading">Create an Account</CardTitle>
                    <CardDescription>
                        Join Academix to start your AI-powered learning journey.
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
                        <div className="space-y-2">
                            <Label htmlFor="confirm-password">Confirm Password</Label>
                            <Input 
                                id="confirm-password" 
                                type="password" 
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="role">Select Your Role</Label>
                             <Select onValueChange={setSelectedRole} value={selectedRole}>
                                <SelectTrigger id="role" className="w-full">
                                    <SelectValue placeholder="I am a..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {roles.map(role => {
                                        const Icon = role.icon;
                                        return (
                                            <SelectItem key={role.name} value={role.name}>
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
                    </div>
                    <Button onClick={handleSignup} className="w-full mt-6" size="lg" disabled={!email || !password || !selectedRole}>
                        <UserPlus className="mr-2 h-5 w-5" />
                        Sign Up
                    </Button>
                    <div className="mt-4 text-center text-sm">
                        Already have an account?{' '}
                        <Link href="/login" className="underline">
                            Log in
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

