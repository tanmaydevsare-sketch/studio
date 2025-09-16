
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { UploadCloud, PlusCircle } from "lucide-react";
import { Input } from "../ui/input";

interface HotspotLessonEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function HotspotLessonEditor({ content, onContentChange }: HotspotLessonEditorProps) {
    const hasImage = content?.imageUrl;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Hotspot Editor</CardTitle>
                <CardDescription>Upload an image and add clickable hotspots to it.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {!hasImage ? (
                     <div className="flex items-center justify-center w-full">
                        <label htmlFor="hotspot-image-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> background image</p>
                                <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                            </div>
                            <Input id="hotspot-image-upload" type="file" className="hidden" accept="image/*" />
                        </label>
                    </div> 
                ) : (
                    <div className="space-y-4">
                        <div className="relative border rounded-lg p-2">
                             <p className="text-center text-muted-foreground p-20">Image would be displayed here. The editor for adding hotspot points is not yet implemented.</p>
                        </div>
                        <Button variant="outline"><PlusCircle className="mr-2 h-4 w-4" /> Add Hotspot</Button>
                    </div>
                )}
                 <p className="text-xs text-muted-foreground pt-2">The editor for this lesson type is a placeholder. The interactive experience is not yet implemented.</p>
            </CardContent>
        </Card>
    );
}
