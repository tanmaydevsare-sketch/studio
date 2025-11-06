
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from '@/components/ui/select';
import { UserPlus, Shield, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench } from 'lucide-react';

const institutionalRoles = [
    { name: 'Admin', title: 'Institution Manager', icon: Building },
    { name: 'Instructor', title: 'Teacher/Trainer', icon: User },
    { name: 'Student', title: 'Institutional Learner', icon: GraduationCap },
    { name: 'Parent', title: 'Guardian', icon: HeartHandshake },
    { name: 'Staff', title: 'Administrative Support', icon: Users },
];

const independentRoles = [
    { name: 'Independent Instructor', title: 'Solo Creator', icon: UserSquare },
    { name: 'Independent Student', title: 'Public Learner', icon: Contact },
];

const allRoles = [...institutionalRoles, ...independentRoles];

export default function SignupPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('');

    const handleSignup = () => {
        if (password !== confirmPassword) {
            alert('Signup Failed: Passwords do not match.');
            return;
        }

        if (!selectedRole) {
            alert('Signup Failed: Please select a role.');
            return;
        }
        
        // In a real app, you'd handle account creation here.
        // We can use localStorage to "remember" the user's role for the login simulation.
        // This is not a secure practice for a real application.
        const mockUserDatabase: {[email: string]: string} = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        if (mockUserDatabase[email]) {
            alert('Signup Failed: An account with this email already exists.');
            return;
        }

        mockUserDatabase[email] = selectedRole;
        localStorage.setItem('mockUsers', JSON.stringify(mockUserDatabase));

        alert('Signup Successful! Redirecting to login...');
        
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
