
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, Book, Search, Edit, Trash2 } from 'lucide-react';
import { RichTextEditor } from '@/components/rich-text-editor';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

const initialArticles = [
  { id: 'kb-1', title: "How to Reset Your Password", category: 'Account' },
  { id: 'kb-2', title: "Finding Your Course Materials", category: 'Courses' },
  { id: 'kb-3', title: "Browser Compatibility Issues", category: 'Technical' },
];

export default function KnowledgeBasePage() {
  const [isEditorOpen, setEditorOpen] = React.useState(false);
  const [editingArticle, setEditingArticle] = React.useState<any>(null);

  const handleEdit = (article: any) => {
    setEditingArticle(article);
    setEditorOpen(true);
  }
  
  const handleCreateNew = () => {
      setEditingArticle(null);
      setEditorOpen(true);
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Knowledge Base</h2>
        <p className="mt-2 text-muted-foreground">
          Create, edit, and manage help articles and documentation for all users.
        </p>
      </div>
      <Card>
        <CardHeader className="flex-row justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-6 w-6" />
                Article Management
              </CardTitle>
              <CardDescription>A list of all articles in the knowledge base.</CardDescription>
            </div>
             <div className="flex items-center gap-2">
                 <div className="relative flex-1 md:grow-0">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search articles..."
                    className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                  />
                </div>
                <Button onClick={handleCreateNew}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Article
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
            {initialArticles.map(article => (
                <div key={article.id} className="border p-4 rounded-lg flex justify-between items-center">
                    <div>
                        <h3 className="font-semibold">{article.title}</h3>
                        <p className="text-sm text-muted-foreground">Category: {article.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                         <Button variant="outline" size="sm" onClick={() => handleEdit(article)}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                         <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                </div>
            ))}
            </div>
        </CardContent>
      </Card>
      
      <Dialog open={isEditorOpen} onOpenChange={setEditorOpen}>
        <DialogContent className="max-w-4xl h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>{editingArticle ? 'Edit Article' : 'Create New Article'}</DialogTitle>
            <DialogDescription>
              Use the rich text editor to compose the content of your article.
            </DialogDescription>
          </DialogHeader>
           <div className="flex-grow flex flex-col gap-4 overflow-hidden py-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="article-title">Title</Label>
                <Input id="article-title" defaultValue={editingArticle?.title} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="article-category">Category</Label>
                <Input id="article-category" defaultValue={editingArticle?.category} />
              </div>
            </div>
            <div className="space-y-2 flex-grow flex flex-col min-h-0">
              <Label htmlFor="article-content">Content</Label>
              <RichTextEditor id="article-content" value={editingArticle?.content || ''} onChange={() => {}} className="flex-grow"/>
            </div>
          </div>
          <DialogFooter className="mt-auto">
            <Button variant="outline" onClick={() => setEditorOpen(false)}>Cancel</Button>
            <Button onClick={() => setEditorOpen(false)}>Save Article</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
