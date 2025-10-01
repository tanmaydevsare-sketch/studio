

'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, Link as LinkIcon, Search, ChevronDown, ExternalLink } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { recommendedLinks, courses } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';


function RecommendedLinksTab() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
    
    const studentCourses = [...new Set(recommendedLinks.map(link => link.courseId))];

    const handleCourseFilterChange = (courseId: string) => {
        setSelectedCourses(prev => 
            prev.includes(courseId) 
            ? prev.filter(id => id !== courseId) 
            : [...prev, courseId]
        );
    };

    const filteredLinks = recommendedLinks.filter(link => {
        const matchesSearch = link.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              link.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCourse = selectedCourses.length === 0 || selectedCourses.includes(link.courseId);
        return matchesSearch && matchesCourse;
    });
    
    const groupedLinks = filteredLinks.reduce((acc, link) => {
        if (!acc[link.courseId]) {
            acc[link.courseId] = [];
        }
        acc[link.courseId].push(link);
        return acc;
    }, {} as Record<string, typeof filteredLinks>);
    
    const getCourseName = (courseId: string) => {
        return courses.find(c => c.id === courseId)?.title || 'General';
    };
    
    const courseIdsWithLinks = Object.keys(groupedLinks);
    
  return (
      <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search links..." 
                        className="pl-10" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                            Filter by Course <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>Courses</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {studentCourses.map(courseId => (
                            <DropdownMenuCheckboxItem
                                key={courseId}
                                checked={selectedCourses.includes(courseId)}
                                onCheckedChange={() => handleCourseFilterChange(courseId)}
                            >
                                {getCourseName(courseId)}
                            </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </CardHeader>
        <CardContent>
            {courseIdsWithLinks.length > 0 ? (
                 <Accordion type="multiple" defaultValue={courseIdsWithLinks.map(id => `course-${id}`)} className="w-full">
                    {courseIdsWithLinks.map(courseId => (
                        <AccordionItem value={`course-${courseId}`} key={courseId}>
                            <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                                {getCourseName(courseId)}
                                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                            </AccordionTrigger>
                            <AccordionContent className="pt-2">
                                <div className="space-y-3">
                                    {groupedLinks[courseId].map(link => (
                                         <div key={link.id} className="border rounded-lg p-4 bg-background/50 hover:bg-accent/50 transition-colors">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-semibold text-base">{link.title}</h3>
                                                    <p className="text-sm text-muted-foreground mt-1">{link.description}</p>
                                                    <p className="text-xs text-muted-foreground mt-2">Shared by: {link.instructor}</p>
                                                </div>
                                                <Button asChild variant="outline" size="sm" className="ml-4 flex-shrink-0">
                                                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                                                        Visit <ExternalLink className="ml-2 h-4 w-4" />
                                                    </a>
                                                </Button>
                                            </div>
                                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline truncate block mt-1">
                                                {link.url}
                                            </a>
                                         </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                 </Accordion>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <LinkIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">No Links Found</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
            )}
        </CardContent>
      </Card>
  )
}

export default function CommunicationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Communication</h2>
        <p className="mt-2 text-muted-foreground">
          View messages, announcements, and recommended links from your instructors.
        </p>
      </div>

       <Tabs defaultValue="inbox" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="inbox">
            <Mail className="mr-2 h-4 w-4" />
            Inbox
          </TabsTrigger>
          <TabsTrigger value="links">
            <LinkIcon className="mr-2 h-4 w-4" />
            Recommended Links
          </TabsTrigger>
        </TabsList>
        <TabsContent value="inbox" className="mt-6">
            <Card>
                <CardHeader>
                  <CardTitle>Inbox</CardTitle>
                  <CardDescription>Messages and announcements from your instructors will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center py-10">Your inbox is empty.</p>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="links" className="mt-6">
            <RecommendedLinksTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
