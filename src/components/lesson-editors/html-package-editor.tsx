
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { UploadCloud, File, Trash2 } from "lucide-react";
import { useState } from "react";

interface HtmlPackageEditorProps {
    content: any;
    onContentChange: (newContent: any) => void;
}

export function HtmlPackageEditor({ content, onContentChange }: HtmlPackageEditorProps) {
    const [fileName, setFileName] = useState(content?.fileName || null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            // In a real app, you would upload the file here and get a URL
            // For now, we'll just store the name and a placeholder URL
            onContentChange({ 
                fileName: file.name,
                url: '/placeholder-package.zip' 
            });
        }
    };
    
    const removeFile = () => {
        setFileName(null);
        onContentChange({
            fileName: null,
            url: null
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>HTML5 Package Lesson</CardTitle>
                <CardDescription>Upload a .zip file containing your interactive HTML5 content (e.g., from Adobe Animate).</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="html-package-upload">Upload Package</Label>
                    {fileName ? (
                        <div className="flex items-center justify-between p-3 border rounded-md bg-muted/50">
                           <div className="flex items-center gap-3">
                               <File className="h-5 w-5 text-muted-foreground"/>
                               <span className="font-medium text-sm">{fileName}</span>
                           </div>
                           <Button variant="ghost" size="icon" onClick={removeFile}>
                               <Trash2 className="h-4 w-4 text-destructive"/>
                           </Button>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center w-full">
                            <label htmlFor="html-package-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">ZIP file (MAX. 50MB)</p>
                                </div>
                                <Input id="html-package-upload" type="file" className="hidden" onChange={handleFileChange} accept=".zip" />
                            </label>
                        </div> 
                    )}
                </div>
                 <p className="text-xs text-muted-foreground pt-2">The uploaded package will be unzipped and served from a secure sandbox environment. Ensure your package contains an `index.html` file at the root.</p>
            </CardContent>
        </Card>
    );
}
