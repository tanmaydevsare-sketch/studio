
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bot, BookOpen, Users, Search, CheckCircle } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { courses } from '@/lib/data';
import { CourseCard } from '@/components/course-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const featuredCourses = courses.slice(0, 3);
const instructors = [
  { name: 'Jane Doe', avatar: 'https://picsum.photos/seed/user1/100/100', tagline: 'Web Development Expert' },
  { name: 'John Smith', avatar: 'https://picsum.photos/seed/user2/100/100', tagline: 'JavaScript Specialist' },
  { name: 'Alice Johnson', avatar: 'https://picsum.photos/seed/user3/100/100', tagline: 'UX/UI Designer' },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-4 md:px-6 bg-background/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg font-heading">
          <Bot className="h-6 w-6 text-primary" />
          <span>Academix</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center text-center py-20 md:py-32 lg:py-40 px-4">
          <div className="absolute inset-0 z-0">
             <Image 
                src="https://picsum.photos/seed/academix-hero/1200/800" 
                alt="Abstract learning background" 
                fill
                className="object-cover opacity-10"
                data-ai-hint="modern learning"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
          </div>
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading tracking-tight">
              The Future of Learning, Powered by AI
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Academix is a revolutionary platform that uses artificial intelligence to create personalized learning experiences for everyone.
            </p>
             <div className="mt-8 max-w-xl mx-auto">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="What do you want to learn?" className="w-full h-14 pl-12 pr-32 rounded-full text-base"/>
                    <Button size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-10">
                        Search
                    </Button>
                </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-heading">Why Academix?</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Discover the features that make our platform the ultimate tool for modern education and training.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <Bot className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold font-heading">AI-Powered Course Generation</h3>
                <p className="mt-2 text-muted-foreground">
                  Instantly generate comprehensive course outlines, descriptions, and lesson ideas from a simple topic, accelerating your content creation process.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold font-heading">Interactive Learning Modules</h3>
                <p className="mt-2 text-muted-foreground">
                  Go beyond simple videos. Engage learners with quizzes, text-based lessons, and unique AI-powered roleplaying scenarios for practical skill development.
                </p>
              </div>
              <div className="flex flex-col items-center">
                 <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold font-heading">Flexible User Roles</h3>
                <p className="mt-2 text-muted-foreground">
                  Our platform supports a comprehensive role system for institutions, solo instructors, students, and parents, ensuring everyone has the right tools for their needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses Section */}
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading">Featured Courses</h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Explore some of our most popular courses, crafted by expert instructors.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {featuredCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Button size="lg" asChild>
                        <Link href="/courses">View All Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
            </div>
        </section>
        
        {/* Meet Our Instructors Section */}
        <section className="py-16 md:py-24 bg-secondary/50">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading">Meet Our Instructors</h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Learn from the best. Our instructors are industry experts passionate about sharing their knowledge.
                    </p>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {instructors.map(instructor => (
                        <div key={instructor.name} className="flex flex-col items-center text-center">
                            <Avatar className="h-32 w-32 mb-4">
                                <AvatarImage src={instructor.avatar} alt={instructor.name} />
                                <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <h4 className="text-xl font-semibold">{instructor.name}</h4>
                            <p className="text-muted-foreground">{instructor.tagline}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

         {/* Pricing Section */}
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading">Find a Plan That's Right For You</h2>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Whether you're a solo creator or a large institution, we have a plan that fits your needs.
                    </p>
                </div>
                <Tabs defaultValue="individuals" className="max-w-6xl mx-auto">
                    <TabsList className="grid w-full grid-cols-2 mb-8">
                        <TabsTrigger value="individuals">For Individuals</TabsTrigger>
                        <TabsTrigger value="institutions">For Institutions</TabsTrigger>
                    </TabsList>
                    <TabsContent value="individuals">
                        <div className="grid lg:grid-cols-2 gap-8">
                            <Card className="flex flex-col">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Creator Pro</CardTitle>
                                    <CardDescription>Perfect for solo instructors and content creators.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className="text-4xl font-bold">$49<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Unlimited course creation</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Host live classes & webinars</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Marketing & coupon tools</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Direct student communication</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Payout management</li>
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full" asChild><Link href="/signup">Get Started as Creator</Link></Button>
                                </CardFooter>
                            </Card>
                            <Card className="flex flex-col">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Learner</CardTitle>
                                    <CardDescription>For individual learners purchasing courses.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                     <p className="text-4xl font-bold">Free<span className="text-sm font-normal text-muted-foreground"> to sign up</span></p>
                                     <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Pay per course</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Access to entire public catalog</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Track your own progress</li>
                                     </ul>
                                </CardContent>
                                <CardFooter>
                                     <Button variant="secondary" className="w-full" asChild><Link href="/signup">Sign Up to Learn</Link></Button>
                                </CardFooter>
                            </Card>
                        </div>
                    </TabsContent>
                    <TabsContent value="institutions">
                        <div className="grid md:grid-cols-3 gap-8">
                            <Card className="flex flex-col">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Starter</CardTitle>
                                    <CardDescription>For small teams and departments.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className="text-4xl font-bold">$999<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Up to 100 users</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Core course management</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Basic analytics</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Standard support</li>
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button variant="secondary" className="w-full" asChild><Link href="/signup">Get Started</Link></Button>
                                </CardFooter>
                            </Card>
                             <Card className="flex flex-col border-primary shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Pro</CardTitle>
                                    <CardDescription>A balanced solution for growing institutions.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className="text-4xl font-bold">$2,500<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Up to 1,000 users</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Advanced analytics & reporting</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Certificate management</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Custom branding</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Priority support</li>
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full" asChild><Link href="/signup">Contact Sales</Link></Button>
                                </CardFooter>
                            </Card>
                            <Card className="flex flex-col">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Enterprise</CardTitle>
                                    <CardDescription>Complete control for large organizations.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className="text-4xl font-bold">Custom</p>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Unlimited users</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Single Sign-On (SSO)</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />API access</li>
                                        <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary" />Dedicated account manager</li>
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button variant="secondary" className="w-full" asChild><Link href="/signup">Contact Sales</Link></Button>
                                </CardFooter>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Academix. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
