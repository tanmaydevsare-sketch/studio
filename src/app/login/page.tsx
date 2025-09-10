
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Briefcase, Building, User, UserSquare, GraduationCap, Contact, HeartHandshake, Users, Wrench, ArrowRight } from 'lucide-react';
import Link from 'next/link';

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
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
            <Card className="w-full max-w-3xl mb-8">
                 <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <GraduationCap className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-3xl font-heading">Welcome to Academix</CardTitle>
                    <CardDescription>
                        Please select your role to log in to the appropriate portal.
                    </CardDescription>
                </CardHeader>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-3xl">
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
             <div className="mt-8 text-center text-sm">
                Don't have an account?{' '}
                <Link href="/signup" className="underline font-semibold">
                    Sign up here
                </Link>
            </div>
        </div>
    );
}
