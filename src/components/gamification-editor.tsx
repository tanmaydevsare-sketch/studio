
'use client';

import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Award, Star, Trophy, PlusCircle, Trash2, Edit } from 'lucide-react';
import Image from 'next/image';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import React from 'react';

type GamificationSettings = NonNullable<Course['gamification']>;
type Badge = GamificationSettings['badges'][0];

function BadgeDialog({ badge, onSave, onOpenChange, children }: { badge: Badge, onSave: (badge: Badge) => void, onOpenChange: (open: boolean) => void, children: React.ReactNode }) {
    const [editedBadge, setEditedBadge] = React.useState(badge);

    const handleSave = () => {
        onSave(editedBadge);
        onOpenChange(false);
    }
    
    return (
        <Dialog onOpenChange={onOpenChange}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Badge</DialogTitle>
                </DialogHeader>
                 <div className="space-y-4 py-4">
                    <Label className="space-y-2">
                        <span>Badge Name</span>
                        <Input value={editedBadge.name} onChange={e => setEditedBadge({...editedBadge, name: e.target.value})} />
                    </Label>
                    <Label className="space-y-2">
                        <span>Description</span>
                        <Input value={editedBadge.description} onChange={e => setEditedBadge({...editedBadge, description: e.target.value})} />
                    </Label>
                    <Label className="space-y-2">
                        <span>Image URL</span>
                        <Input value={editedBadge.imageUrl} onChange={e => setEditedBadge({...editedBadge, imageUrl: e.target.value})} />
                    </Label>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSave}>Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export function GamificationEditor({ gamificationSettings, onGamificationChange }: { gamificationSettings?: GamificationSettings; onGamificationChange: (settings: GamificationSettings) => void; }) {
    const [editingBadge, setEditingBadge] = React.useState<Badge | null>(null);

    if (!gamificationSettings) return null;

    const handleFieldChange = (key: keyof GamificationSettings, value: any) => {
        onGamificationChange({ ...gamificationSettings, [key]: value });
    };
    
    const handleAddBadge = () => {
        const newBadge: Badge = {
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

    const handleSaveBadge = (updatedBadge: Badge) => {
        handleFieldChange('badges', gamificationSettings.badges.map(b => b.id === updatedBadge.id ? updatedBadge : b));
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
                        <Label className="flex items-center justify-between rounded-lg border p-3">
                           <span>Enable Points</span>
                            <Switch
                                checked={gamificationSettings.pointsEnabled}
                                onCheckedChange={(checked) => handleFieldChange('pointsEnabled', checked)}
                            />
                        </Label>
                        <Label className="space-y-2">
                            <span className="text-xs">Points per Lesson</span>
                            <Input type="number" value={gamificationSettings.pointsPerLesson} onChange={(e) => handleFieldChange('pointsPerLesson', parseInt(e.target.value) || 0)} />
                        </Label>
                        <Label className="space-y-2">
                            <span className="text-xs">Points per Quiz</span>
                            <Input type="number" value={gamificationSettings.pointsPerQuiz} onChange={(e) => handleFieldChange('pointsPerQuiz', parseInt(e.target.value) || 0)} />
                        </Label>
                        <Label className="space-y-2">
                           <span className="text-xs">Points per Roleplay</span>
                            <Input type="number" value={gamificationSettings.pointsPerRoleplay} onChange={(e) => handleFieldChange('pointsPerRoleplay', parseInt(e.target.value) || 0)} />
                        </Label>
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
                        <Label className="flex items-center justify-between rounded-lg border p-3">
                           <span>Enable Leaderboard</span>
                            <Switch
                                checked={gamificationSettings.leaderboardEnabled}
                                onCheckedChange={(checked) => handleFieldChange('leaderboardEnabled', checked)}
                            />
                        </Label>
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
                            Create and manage badges that students can earn.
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
                                        <BadgeDialog badge={badge} onSave={handleSaveBadge} onOpenChange={(open) => !open && setEditingBadge(null)}>
                                             <Button size="sm" variant="outline" onClick={() => setEditingBadge(badge)}>
                                                <Edit className="mr-1 h-3 w-3" /> Edit
                                             </Button>
                                        </BadgeDialog>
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
