
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Edit, Users, Video } from 'lucide-react';
import { CourseProgressCard } from '@/components/course-progress-card';
import { courses, userProgress } from '@/lib/data';

const upcomingClasses = [
    { title: "Advanced CSS Grid", time: "Tomorrow, 10:00 AM", course: "Web Development" },
    { title: "React Hooks Deep Dive", time: "Friday, 2:00 PM", course: "Advanced JavaScript" },
];

const recentSubmissions = [
    { student: "Alice Johnson", course: "Intro to Web Dev", assignment: "HTML Final Project" },
    { student: "Bob Williams", course: "Advanced JavaScript", assignment: "Promise Chain Exercise" },
    { student: "Charlie Brown", course: "Intro to Web Dev", assignment: "CSS Box Model HW" },
];

export default function StudentDashboardPage() {
    const userCourses = userProgress.map(progress => {
        const course = courses.find(c => c.id === progress.courseId);
        return { ...course, ...progress };
    }).filter(item => item.title);


  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Student Dashboard</h2>
        <p className="mt-2 text-muted-foreground">
          Welcome back! Here's a summary of your learning journey.
        </p>
      </div>


      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Your Courses */}
        <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold font-heading">My Courses</h3>
            {userCourses.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                {userCourses.map(course => (
                    <CourseProgressCard key={course.id} course={course as any} />
                ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
                    <h3 className="text-xl font-semibold">You're not enrolled in any courses yet.</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Explore our course catalog to get started.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/courses">
                            Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            )}

             <h3 className="text-xl font-bold font-heading pt-4">My Assessments</h3>
             <Card>
                <CardContent className="p-4">
                     <ul className="space-y-3">
                        <li className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <span className="font-semibold">HTML Final Project</span>
                                <span className="text-muted-foreground"> in </span>
                                <span className="font-medium">Intro to Web Dev</span>
                            </div>
                            <Button variant="secondary" size="sm" asChild className="mt-2 sm:mt-0">
                                <Link href="/student/assessments">View Assessment</Link>
                            </Button>
                        </li>
                         <li className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <span className="font-semibold">Promise Chain Exercise</span>
                                <span className="text-muted-foreground"> in </span>
                                <span className="font-medium">Advanced JavaScript</span>
                            </div>
                            <Button variant="secondary" size="sm" asChild className="mt-2 sm:mt-0">
                                <Link href="/student/assessments">View Assessment</Link>
                            </Button>
                        </li>
                    </ul>
                     <Button className="w-full mt-4" variant="outline" asChild>
                        <Link href="/student/assessments">View all assessments <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </CardContent>
            </Card>
        </div>

        {/* Upcoming Classes */}
        <div className="space-y-4">
             <h3 className="text-xl font-bold font-heading">Upcoming Live Classes</h3>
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
                        <Link href="/student/live-classes">View all classes <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
