
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

interface VideoLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function VideoLessonEditor({ content, onContentChange }: VideoLessonEditorProps) {
    const videoUrl = content?.url || '';

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onContentChange({ ...content, url: e.target.value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Video Lesson</CardTitle>
                <CardDescription>Enter the URL of the video for this lesson. Supports platforms like YouTube and Vimeo.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="video-url">Video URL</Label>
                    <Input 
                        id="video-url" 
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={videoUrl}
                        onChange={handleUrlChange} 
                    />
                </div>
                {videoUrl && (
                    <div className="aspect-video bg-muted rounded-lg border flex items-center justify-center">
                        <p className="text-muted-foreground text-sm">Video preview would be shown here.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
