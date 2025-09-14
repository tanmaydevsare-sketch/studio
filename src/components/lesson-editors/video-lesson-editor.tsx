
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UploadCloud } from "lucide-react";
import { useState } from "react";


interface VideoLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function VideoLessonEditor({ content, onContentChange }: VideoLessonEditorProps) {
    const [videoSource, setVideoSource] = useState(content?.source || '');
    const [sourceType, setSourceType] = useState(content?.sourceType || 'url');

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setVideoSource(e.target.value);
        onContentChange({ ...content, source: e.target.value, sourceType: 'url' });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // In a real app, you would upload the file here and get a URL
            // For now, we'll just store a local blob URL
            const localUrl = URL.createObjectURL(file);
            setVideoSource(localUrl);
            onContentChange({ ...content, source: localUrl, sourceType: 'upload' });
        }
    };


    return (
        <Card>
            <CardHeader>
                <CardTitle>Video Lesson</CardTitle>
                <CardDescription>Upload a video or provide a URL from a platform like YouTube or Vimeo.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <Tabs defaultValue={sourceType} onValueChange={setSourceType} className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="url">URL</TabsTrigger>
                        <TabsTrigger value="upload">Upload</TabsTrigger>
                    </TabsList>
                    <TabsContent value="url" className="mt-4">
                        <div className="space-y-2">
                            <Label htmlFor="video-url">Video URL</Label>
                            <Input 
                                id="video-url" 
                                placeholder="https://www.youtube.com/watch?v=..."
                                value={sourceType === 'url' ? videoSource : ''}
                                onChange={handleUrlChange} 
                            />
                        </div>
                    </TabsContent>
                    <TabsContent value="upload" className="mt-4">
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="video-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">MP4, MOV, etc.</p>
                                </div>
                                <Input id="video-upload" type="file" className="hidden" onChange={handleFileChange} accept="video/*" />
                            </label>
                        </div> 
                    </TabsContent>
                </Tabs>

                {videoSource && (
                    <div className="aspect-video bg-muted rounded-lg border flex items-center justify-center">
                        <p className="text-muted-foreground text-sm">Video preview would be shown here.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
