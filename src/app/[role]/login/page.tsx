
'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn, Shield, Briefcase, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const roleDetails: { [key: string]: { name: string; icon: React.ElementType } } = {
    superadmin: { name: 'Superadmin', icon: Shield },
    client: { name: 'Client', icon: Briefcase },
    admin: { name: 'Admin', icon: Building },
    instructor: { name: 'Instructor', icon: User },
    'independent-instructor': { name: 'Independent Instructor', icon: UserSquare },
    student: { name: 'Student', icon: GraduationCap },
    'independent-student': { name: 'Independent Student', icon: Contact },
    parent: { name: 'Parent', icon: HeartHandshake },
    staff: { name: 'Staff', icon: Users },
    'technical-support': { name: 'Technical Support', icon: Wrench },
};

export default function RoleLoginPage() {
    const router = useRouter();
    const params = useParams();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const roleKey = typeof params.role === 'string' ? params.role : '';
    const roleInfo = roleDetails[roleKey] || { name: 'User', icon: User };
    const Icon = roleInfo.icon;
    
    // Create a demo email for the role
    const demoEmail = `${roleInfo.name.toLowerCase().replace(/\s/g, '.')}@academix.com`;

    const handleLogin = () => {
        // In a real app, you would validate credentials here.
        // We'll simulate a successful login for the specific role.
        
        // This checks if the user exists from the signup flow.
        const mockUserDatabase: {[email: string]: string} = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        const registeredRole = mockUserDatabase[email];

        let loginRole = roleInfo.name;
        let isDemo = false;

        if (registeredRole) {
            // User exists, but we should check if they are logging into the correct portal.
            if (registeredRole !== roleInfo.name) {
                toast({
                    variant: 'destructive',
                    title: 'Login Failed',
                    description: `This account is for a ${registeredRole}. Please use the ${registeredRole} login portal.`,
                });
                return;
            }
            loginRole = registeredRole;
        } else {
            // If the user doesn't exist, we can use the demo email for this portal.
            if (email !== demoEmail) {
                toast({
                    variant: 'destructive',
                    title: 'Login Failed',
                    description: `No user found with that email. Please sign up or use the demo email for this role.`,
                });
                return;
            }
            isDemo = true;
        }

        localStorage.setItem('userRole', loginRole);
        toast({
            title: 'Login Successful',
            description: `Logged in as ${loginRole}${isDemo ? ' (Demo)' : ''}. Redirecting to dashboard...`,
        });
        router.push('/dashboard');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <Icon className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-heading">{roleInfo.name} Login</CardTitle>
                    <CardDescription>
                        Enter your credentials to access the {roleInfo.name} dashboard.
                        <br /> For demo, use email: <strong className="text-primary">{demoEmail}</strong>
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
                        Login as {roleInfo.name}
                    </Button>
                     <div className="mt-4 text-center text-sm">
                        <Link href="/login" className="underline flex items-center justify-center">
                           <ArrowLeft className="mr-2 h-4 w-4" /> Back to Role Selection
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
