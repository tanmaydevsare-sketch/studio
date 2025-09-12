

'use client';

import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Award, Star, Trophy, PlusCircle, Trash2 } from 'lucide-react';
import Image from 'next/image';

type GamificationSettings = NonNullable<Course['gamification']>;

interface GamificationEditorProps {
    gamificationSettings?: GamificationSettings;
    onGamificationChange: (settings: GamificationSettings) => void;
}

export function GamificationEditor({ gamificationSettings, onGamificationChange }: GamificationEditorProps) {
    if (!gamificationSettings) return null;

    const handleFieldChange = (key: keyof GamificationSettings, value: any) => {
        onGamificationChange({ ...gamificationSettings, [key]: value });
    };
    
    const handleAddBadge = () => {
        const newBadge = {
            id: `badge-${Date.now()}`,
            name: "New Achievement",
            description: "A short description",
            imageUrl: `https://picsum.photos/seed/badge${Date.now()}/100/100`
        };
        handleFieldChange('badges', [...gamificationSettings.badges, newBadge]);
    };

    const handleDeleteBadge = (badgeId: string) => {
        handleFieldChange('badges', gamificationSettings.badges.filter(b => b.id !== badgeId));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-2">
            <div className="lg:col-span-1 flex flex-col gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Star className="h-6 w-6" />
                            Points System
                        </CardTitle>
                        <CardDescription>
                            Award points for activities.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-3">
                            <Label htmlFor="enable-points">Enable Points</Label>
                            <Switch
                                id="enable-points"
                                checked={gamificationSettings.pointsEnabled}
                                onCheckedChange={(checked) => handleFieldChange('pointsEnabled', checked)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lesson-points" className="text-xs">Points per Lesson</Label>
                            <Input id="lesson-points" type="number" value={gamificationSettings.pointsPerLesson} onChange={(e) => handleFieldChange('pointsPerLesson', parseInt(e.target.value) || 0)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quiz-points" className="text-xs">Points per Quiz</Label>
                            <Input id="quiz-points" type="number" value={gamificationSettings.pointsPerQuiz} onChange={(e) => handleFieldChange('pointsPerQuiz', parseInt(e.target.value) || 0)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="roleplay-points" className="text-xs">Points per Roleplay</Label>
                            <Input id="roleplay-points" type="number" value={gamificationSettings.pointsPerRoleplay} onChange={(e) => handleFieldChange('pointsPerRoleplay', parseInt(e.target.value) || 0)} />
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
                            Configure the student leaderboard.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between rounded-lg border p-3">
                           <Label htmlFor="enable-leaderboard">Enable Leaderboard</Label>
                            <Switch
                                id="enable-leaderboard"
                                checked={gamificationSettings.leaderboardEnabled}
                                onCheckedChange={(checked) => handleFieldChange('leaderboardEnabled', checked)}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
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
                            <Button onClick={handleAddBadge}><PlusCircle className="mr-2 h-4 w-4" />Create New Badge</Button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {gamificationSettings.badges.map(badge => (
                                <div key={badge.id} className="border rounded-lg p-4 text-center flex flex-col items-center">
                                    <Image src={badge.imageUrl} alt={badge.name} width={80} height={80} className="rounded-full mb-2" data-ai-hint="illustration award" />
                                    <h4 className="font-semibold">{badge.name}</h4>
                                    <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                                    <div className="flex gap-2 mt-auto">
                                        <Button size="sm" variant="outline">Edit</Button>
                                        <Button size="sm" variant="destructive" className="px-2 py-1 h-auto" onClick={() => handleDeleteBadge(badge.id)}><Trash2 className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
