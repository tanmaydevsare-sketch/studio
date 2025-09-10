import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bot, BookOpen, Users } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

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
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Get Started for Free <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard">
                  Explore Dashboard
                </Link>
              </Button>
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
                  Instantly generate comprehensive course outlines and content from a simple topic idea.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold font-heading">Interactive Learning Modules</h3>
                <p className="mt-2 text-muted-foreground">
                  Engage learners with videos, quizzes, text-based lessons, and unique AI roleplaying scenarios.
                </p>
              </div>
              <div className="flex flex-col items-center">
                 <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold font-heading">Flexible User Roles</h3>
                <p className="mt-2 text-muted-foreground">
                  A comprehensive role system for platform owners, institutions, instructors, and students.
                </p>
              </div>
            </div>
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
