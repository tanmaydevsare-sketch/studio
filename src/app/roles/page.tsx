import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, GraduationCap, Shield, Briefcase, Building, UserSquare, Users, HeartHandshake, Wrench, Contact } from 'lucide-react';

const roles = [
    {
        name: 'Superadmin',
        title: 'Platform Owner',
        icon: Shield,
        description: 'Has complete control over the entire platform. This is the top-level owner.',
        permissions: [
            'Manages reseller Clients',
            'Onboards direct-Admin institutions',
            'Views platform-wide analytics',
            'Handles top-level billing',
            'Configures global settings',
        ],
    },
    {
        name: 'Client',
        title: 'Reseller',
        icon: Briefcase,
        description: 'A B2B partner who manages and resells the platform to a portfolio of other institutions.',
        permissions: [
            'Onboards and manages their own Admins',
            'Tracks their revenue share',
            'Views high-level reports on their managed institutions',
        ],
    },
    {
        name: 'Admin',
        title: 'Institution Manager',
        icon: Building,
        description: 'Manages a single institution, like a university, school, or corporate training department.',
        permissions: [
            'Manages all users (instructors, staff, students) within their institution',
            'Oversees all courses and enrollments',
            'Customizes their institution\'s branding and settings',
        ],
    },
    {
        name: 'Instructor',
        title: 'Teacher/Trainer',
        icon: User,
        description: 'A teacher or course creator operating within an institution.',
        permissions: [
            'Builds and manages course content',
            'Grades assignments',
            'Conducts live classes',
            'Communicates with their enrolled students',
        ],
    },
    {
        name: 'Independent Instructor',
        title: 'Solo Creator',
        icon: UserSquare,
        description: 'A creator who builds and sells courses directly to the public.',
        permissions: [
            'All features of a standard Instructor',
            'Manages their own public-facing website',
            'Uses marketing tools (like coupons)',
            'Handles their own billing and payouts',
        ],
    },
    {
        name: 'Student',
        title: 'Institutional Learner',
        icon: GraduationCap,
        description: 'A learner enrolled in courses as part of a specific institution.',
        permissions: [
            'Accesses course materials',
            'Participates in quizzes and live classes',
            'Tracks their progress',
            'Earns certificates',
        ],
    },
    {
        name: 'Independent Student',
        title: 'Public Learner',
        icon: Contact,
        description: 'A learner who purchases courses directly from the public catalog of Independent Instructors.',
        permissions: [
            'Browses the global catalog',
            'Buys and accesses courses',
            'Manages their personal account',
        ],
    },
    {
        name: 'Parent',
        title: 'Guardian',
        icon: HeartHandshake,
        description: 'Monitors the progress of one or more linked students.',
        permissions: [
            'Views their children\'s course progress',
            'Sees schedules',
            'Communicates directly with their instructors',
        ],
    },
    {
        name: 'Staff',
        title: 'Administrative Support',
        icon: Users,
        description: 'Assists with student management within an institution.',
        permissions: [
            'Manages the student directory',
            'Processes enrollments',
            'Provides non-academic support',
        ],
    },
    {
        name: 'Technical Support',
        title: 'Platform Support',
        icon: Wrench,
        description: 'A platform-level role responsible for resolving technical issues.',
        permissions: [
            'Manages support tickets from all users',
            'Maintains the platform\'s knowledge base',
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
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                {roles.map(role => (
                    <Card key={role.name} className="flex flex-col">
                        <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-3">
                           <role.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                           <div className="flex flex-col">
                                <CardTitle className="text-xl font-headline">{role.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">{role.title}</p>
                           </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground mb-4 text-sm">{role.description}</p>
                            <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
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
