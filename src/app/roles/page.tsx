import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, GraduationCap, Shield } from 'lucide-react';

const roles = [
    {
        name: 'Student',
        icon: GraduationCap,
        description: 'Students can enroll in courses, view lessons, take quizzes, and track their progress. Their primary goal is to learn and complete courses.',
        permissions: [
            'Browse and enroll in courses',
            'View lesson content (videos, text)',
            'Participate in quizzes and AI roleplays',
            'Track personal progress',
            'Post in course discussions',
        ],
    },
    {
        name: 'Instructor',
        icon: User,
        description: 'Instructors can create and manage their own courses. They can use AI tools to generate course ideas, upload content, and interact with students.',
        permissions: [
            'Create new courses and modules',
            'Use AI to generate course outlines',
            'Upload and manage lesson materials',
            'View student progress in their courses',
            'Manage course discussions',
        ],
    },
    {
        name: 'Admin',
        icon: Shield,
        description: 'Admins have full control over the platform. They can manage users, oversee all courses, and configure site-wide settings.',
        permissions: [
            'Manage all users and roles',
            'Edit or delete any course',
            'View platform-wide analytics',
            'Configure platform settings',
            'Ensure content quality and standards',
        ],
    },
];

export default function RolesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">User Roles & Capabilities</h2>
                <p className="mt-2 text-muted-foreground">
                    Understand what each role can do on the Academix platform.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                {roles.map(role => (
                    <Card key={role.name}>
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                           <role.icon className="h-8 w-8 text-primary" />
                           <CardTitle className="text-2xl font-headline">{role.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">{role.description}</p>
                            <h4 className="font-semibold mb-2">Key Permissions:</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {role.permissions.map(permission => (
                                    <li key={permission}>{permission}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
