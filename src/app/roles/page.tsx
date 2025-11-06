import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, GraduationCap, Shield, Building, UserSquare, Users, HeartHandshake, Wrench, Contact } from 'lucide-react';

const roleCategories = [
    {
        category: "Platform Management",
        roles: [
            {
                name: 'Superadmin',
                title: 'Platform Owner',
                icon: Shield,
                description: 'Has complete control over the entire platform. This is the top-level owner with full access to all features, including billing, user management, and technical support functions.',
                permissions: [
                    'Manages institutions and instructors',
                    'Views platform-wide analytics',
                    'Creates and manages all subscription plans',
                    'Inherits all Technical Support capabilities'
                ],
            },
        ]
    },
    {
        category: "Institutional Users",
        roles: [
            {
                name: 'Admin',
                title: 'Institution Manager',
                icon: Building,
                description: 'Manages a single institution, like a university, school, or corporate training department.',
                permissions: [
                    'Manages all users (instructors, staff, students) within their institution',
                    'Oversees all courses and enrollments for the institution',
                    'Customizes their institution\'s branding and settings',
                ],
            },
            {
                name: 'Instructor',
                title: 'Institutional Teacher',
                icon: User,
                description: 'A teacher or course creator operating within an institution.',
                permissions: [
                    'Builds and manages assigned course content',
                    'Grades assignments and communicates with enrolled students',
                    'Conducts live classes for their courses',
                ],
            },
            {
                name: 'Student',
                title: 'Institutional Learner',
                icon: GraduationCap,
                description: 'A learner enrolled in courses as part of a specific institution.',
                permissions: [
                    'Accesses enrolled course materials',
                    'Participates in quizzes and live classes',
                    'Tracks their progress and earns certificates',
                ],
            },
            {
                name: 'Parent',
                title: 'Guardian',
                icon: HeartHandshake,
                description: 'Monitors the progress of one or more linked students within an institution.',
                permissions: [
                    'Views their children\'s course progress and schedules',
                    'Communicates directly with their children\'s instructors',
                ],
},
            {
                name: 'Staff',
                title: 'Administrative Support',
                icon: Users,
                description: 'Assists with student management and support within an institution.',
                permissions: [
                    'Manages the student directory and processes enrollments',
                    'Provides non-academic support and handles support tickets',
                ],
            },
        ]
    },
    {
        category: "Independent Users",
        roles: [
            {
                name: 'Independent Instructor',
                title: 'Solo Creator',
                icon: UserSquare,
                description: 'A creator who builds and sells courses directly to the public.',
                permissions: [
                    'All features of an institutional Instructor',
                    'Manages their own public-facing creator website',
                    'Uses marketing tools (like coupons) to promote courses',
                    'Handles their own billing and payouts',
                ],
            },
            {
                name: 'Independent Student',
                title: 'Public Learner',
                icon: Contact,
                description: 'A learner who purchases courses directly from the public catalog of Independent Instructors.',
                permissions: [
                    'Browses and purchases courses from the global catalog',
                    'Manages their personal account and learning progress',
                ],
            },
        ]
    }
];

export default function RolesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">User Roles & Capabilities</h2>
                <p className="mt-2 text-muted-foreground">
                    Understand what each role can do on the Academix platform.
                </p>
            </div>
            <div className="space-y-12">
                {roleCategories.map(category => (
                    <div key={category.category}>
                        <h3 className="text-2xl font-semibold font-heading mb-6">{category.category}</h3>
                        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                            {category.roles.map(role => (
                                <Card key={role.name} className="flex flex-col">
                                    <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-3">
                                    <role.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                                    <div className="flex flex-col">
                                        <CardTitle className="text-xl font-heading">{role.name}</CardTitle>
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
                ))}
            </div>
        </div>
    );
}
