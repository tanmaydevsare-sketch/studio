
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, HelpCircle, Users, Video } from 'lucide-react';

const stats = [
  { title: "Enrolled Students", value: "1,250", icon: Users },
  { title: "Active Courses", value: "8", icon: BookOpen },
  { title: "Assignments to Grade", value: "24", icon: HelpCircle },
  { title: "Next Live Class", value: "Tomorrow, 10:00 AM", icon: Calendar },
];

const recentCourses = [
  { id: "intro-to-web-dev", title: "Introduction to Web Development" },
  { id: "advanced-javascript", title: "Advanced JavaScript Concepts" },
  { id: "ux-design-fundamentals", title: "UX Design Fundamentals" },
];

const upcomingClasses = [
    { title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const recentSubmissions = [
    { student: "Alice Johnson", course: "Intro to Web Dev", assignment: "HTML Final Project" },
    { student: "Bob Williams", course: "Advanced JavaScript", assignment: "Promise Chain Exercise" },
    { student: "Charlie Brown", course: "Intro to Web Dev", assignment: "CSS Box Model HW" },
];

export default function InstructorDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Instructor Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Your central hub for teaching activities and pending tasks.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Your Courses */}
        <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold font-heading">Your Courses</h3>
            <Card>
                <CardContent className="p-4">
                    <ul className="space-y-3">
                        {recentCourses.map(course => (
                            <li key={course.id} className="flex items-center justify-between">
                                <span className="font-medium">{course.title}</span>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/instructor/courses`}>Manage</Link>
                                </Button>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

             <h3 className="text-xl font-bold font-heading pt-4">Recent Student Submissions</h3>
             <Card>
                <CardContent className="p-4">
                     <ul className="space-y-3">
                        {recentSubmissions.map((sub, i) => (
                            <li key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <span className="font-semibold">{sub.student}</span>
                                    <span className="text-muted-foreground"> submitted </span>
                                    <span className="font-medium">{sub.assignment}</span>
                                </div>
                                <Button variant="secondary" size="sm" asChild className="mt-2 sm:mt-0">
                                    <Link href="/instructor/grading">Go to Grading</Link>
                                </Button>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>

        {/* Upcoming Classes */}
        <div className="space-y-4">
             <h3 className="text-xl font-bold font-heading">Upcoming Classes</h3>
             <Card>
                <CardContent className="p-4">
                     <ul className="space-y-4">
                        {upcomingClasses.map((item, i) => (
                             <li key={i} className="flex items-start gap-3">
                                 <Video className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                 <div>
                                     <p className="font-semibold">{item.title}</p>
                                     <p className="text-sm text-muted-foreground">{item.time}</p>
                                      <p className="text-xs text-muted-foreground/80">{item.course}</p>
                                 </div>
                             </li>
                        ))}
                    </ul>
                    <Button className="w-full mt-4" asChild>
                        <Link href="/instructor/live-classes">View all classes <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
