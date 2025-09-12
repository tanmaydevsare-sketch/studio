

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Award, Star, Trophy, PlusCircle, Trash2, Gamepad2, ArrowLeft, Book, Settings } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


const badges = [
    { name: 'First Steps', imageUrl: 'https://picsum.photos/seed/badge1/100/100', description: 'Complete your first lesson' },
    { name: 'Module Master', imageUrl: 'https://picsum.photos/seed/badge2/100/100', description: 'Complete a full module' },
    { name: 'Perfect Score', imageUrl: 'https://picsum.photos/seed/badge3/100/100', description: 'Get 100% on a quiz' },
];

export default function GamificationPage() {
    const params = useParams();
    const courseId = params.courseId as string;
    const pathname = usePathname();

    const getCurrentTab = () => {
        if (pathname && pathname.includes('/gamification')) return 'gamification';
        if (pathname && pathname.endsWith('/edit')) return 'setup';
        return 'structure';
    }


    return (
    <div className="space-y-6">
       <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
                 <Link href="/instructor/courses" className="text-sm text-primary hover:underline flex items-center gap-1 mb-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to My Courses
                </Link>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Course Gamification</h2>
                <p className="mt-1 text-muted-foreground">
                    Increase student engagement with points, badges, and leaderboards.
                </p>
            </div>
            <Button>Publish Changes</Button>
        </div>

        <Tabs value={getCurrentTab()} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
                 <TabsTrigger value="setup" asChild>
                    <Link href={`/instructor/courses/${courseId}/edit`}>
                        <Settings className="mr-2 h-4 w-4" />
                        Course Setup
                    </Link>
                </TabsTrigger>
                <TabsTrigger value="structure" asChild>
                    <Link href={`/instructor/courses/${courseId}/edit/structure`}>
                        <Book className="mr-2 h-4 w-4" />
                        Structure & Content
                    </Link>
                </TabsTrigger>
                 <TabsTrigger value="gamification" asChild>
                   <Link href={`/instructor/courses/${courseId}/gamification`}>
                        <Gamepad2 className="mr-2 h-4 w-4" />
                        Gamification
                   </Link>
                </TabsTrigger>
            </TabsList>
            <TabsContent value="gamification" className="py-6">
                 <div className="space-y-8">
                     <Card>
                        <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Star className="h-6 w-6" />
                            Points System
                        </CardTitle>
                        <CardDescription>
                            Award points for completing lessons, quizzes, and other activities.
                        </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <Label htmlFor="enable-points" className="text-base">Enable Points</Label>
                                    <p className="text-sm text-muted-foreground">
                                    Turn the points system on or off for this course.
                                    </p>
                                </div>
                                <Switch id="enable-points" defaultChecked />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="lesson-points">Points per Lesson</Label>
                                    <Input id="lesson-points" type="number" defaultValue="10" />
                                </div>
                                <div>
                                    <Label htmlFor="quiz-points">Points per Quiz</Label>
                                    <Input id="quiz-points" type="number" defaultValue="50" />
                                </div>
                                <div>
                                    <Label htmlFor="roleplay-points">Points per Roleplay</Label>
                                    <Input id="roleplay-points" type="number" defaultValue="30" />
                                </div>
                            </div>
                            <Button>Save Point Settings</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="h-6 w-6" />
                            Badges & Achievements
                        </CardTitle>
                        <CardDescription>
                            Create and manage badges that students can earn for their accomplishments.
                        </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-end mb-4">
                                <Button><PlusCircle className="mr-2 h-4 w-4" />Create New Badge</Button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {badges.map(badge => (
                                    <div key={badge.name} className="border rounded-lg p-4 text-center flex flex-col items-center">
                                        <Image src={badge.imageUrl} alt={badge.name} width={80} height={80} className="rounded-full mb-2" data-ai-hint="illustration award" />
                                        <h4 className="font-semibold">{badge.name}</h4>
                                        <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                                        <div className="flex gap-2 mt-auto">
                                            <Button size="sm" variant="outline">Edit</Button>
                                            <Button size="sm" variant="destructive" className="px-2 py-1 h-auto"><Trash2 className="h-4 w-4" /></Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Trophy className="h-6 w-6" />
                            Leaderboard
                        </CardTitle>
                        <CardDescription>
                            Configure the student leaderboard for this course.
                        </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div className="space-y-0.5">
                                    <Label htmlFor="enable-leaderboard" className="text-base">Enable Leaderboard</Label>
                                    <p className="text-sm text-muted-foreground">
                                    Display a leaderboard to foster friendly competition.
                                    </p>
                                </div>
                                <Switch id="enable-leaderboard" defaultChecked />
                            </div>
                        </CardContent>
                    </Card>
                 </div>
            </TabsContent>
        </Tabs>
    </div>
  );
}
