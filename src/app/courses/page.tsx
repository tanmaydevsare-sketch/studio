
'use client';

import { useState } from 'react';
import { CourseCard } from '@/components/course-card';
import { courses as allCourses } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Search, SlidersHorizontal, X, LayoutGrid, List, Table as TableIcon, PlayCircle, FileText, Bot, BookCopy, Layers, Package, ListOrdered, GitCompareArrows, MousePointerClick, MessageSquareQuote, Pilcrow, Hash, HelpCircle, ChevronDown } from 'lucide-react';
import type { Course, Lesson } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Table as UiTable, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';


type ViewType = 'grid' | 'list' | 'table';

const DURATION_FILTERS = {
    'under-1': 'Under 1 hour',
    '1-to-3': '1-3 hours',
    '3-plus': '3+ hours'
};

const RATING_FILTERS = {
    '4.5': '4.5 stars & up',
    '4.0': '4.0 stars & up',
    '3.5': '3.5 stars & up'
};

const PRICE_FILTERS = ['Paid', 'Free'];
const LEVEL_FILTERS = ['Beginner', 'Intermediate', 'Advanced'];

const lessonTypeIcons: Record<Lesson['type'], React.ElementType> = {
    video: PlayCircle,
    text: FileText,
    quiz: HelpCircle,
    roleplay: Bot,
    flashcard: BookCopy,
    'drag-and-drop': Layers,
    'html-package': Package,
    ordering: ListOrdered,
    matching: GitCompareArrows,
    hotspot: MousePointerClick,
    'fill-in-the-blanks': MessageSquareQuote,
    'word-bank': Pilcrow,
    'numeric-entry': Hash,
};

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState<ViewType>('grid');
  const [filters, setFilters] = useState({
    category: [] as string[],
    instructor: [] as string[],
    level: [] as string[],
    price: [] as string[],
    rating: '',
    duration: '',
  });

  const uniqueCategories = [...new Set(allCourses.map(course => course.category))];
  const uniqueInstructors = [...new Set(allCourses.map(course => course.instructor))];

  const handleMultiSelectFilterChange = (type: 'category' | 'instructor' | 'level' | 'price', value: string) => {
    setFilters(prev => {
        const currentValues = prev[type];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        return { ...prev, [type]: newValues };
    });
  };
  
  const handleSingleSelectFilterChange = (type: 'rating' | 'duration', value: string) => {
      setFilters(prev => ({
          ...prev,
          [type]: prev[type] === value ? '' : value
      }));
  }

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filters.category.length === 0 || filters.category.includes(course.category);
    const matchesInstructor = filters.instructor.length === 0 || filters.instructor.includes(course.instructor);
    const matchesLevel = filters.level.length === 0 || filters.level.includes(course.level);
    const matchesPrice = filters.price.length === 0 || filters.price.includes(course.price);

    const matchesRating = !filters.rating || course.rating >= parseFloat(filters.rating);

    const matchesDuration = !filters.duration || (
        (filters.duration === 'under-1' && course.duration < 60) ||
        (filters.duration === '1-to-3' && course.duration >= 60 && course.duration <= 180) ||
        (filters.duration === '3-plus' && course.duration > 180)
    );

    return matchesSearch && matchesCategory && matchesInstructor && matchesLevel && matchesPrice && matchesRating && matchesDuration;
  });

  const resetFilters = () => {
    setFilters({
      category: [],
      instructor: [],
      level: [],
      price: [],
      rating: '',
      duration: '',
    });
    setSearchTerm('');
  };

  const activeFilterCount = Object.values(filters).reduce((count, value) => {
      if (Array.isArray(value)) return count + value.length;
      if (value) return count + 1;
      return count;
  }, 0);


  const renderCourseContent = (course: Course) => (
    <div className="p-4 bg-muted/50 border-t">
        <h4 className="font-semibold text-base mb-2">Course Content</h4>
        <Accordion type="single" collapsible className="w-full">
            {course.modules.map((module) => (
                <AccordionItem value={`item-${module.id}`} key={module.id}>
                    <AccordionTrigger className="text-base font-semibold hover:no-underline">{module.title} <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                    <AccordionContent>
                        <ul className="space-y-2 p-2">
                            {module.lessons.map(lesson => {
                                const Icon = lessonTypeIcons[lesson.type] || FileText;
                                return (
                                    <li key={lesson.id}>
                                        <Link href={`/courses/${course.id}/lessons/${lesson.id}`} className="flex items-center justify-between p-3 rounded-md hover:bg-background transition-colors">
                                            <div className="flex items-center gap-4">
                                                <Icon className="h-5 w-5 text-primary" />
                                                <span className="font-medium">{lesson.title}</span>
                                            </div>
                                            <span className="text-sm text-muted-foreground">{lesson.duration} min</span>
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
        {course.modules.length === 0 && <p className="text-muted-foreground mt-4 text-sm">Lessons are coming soon for this course!</p>}
    </div>
  );

  const FilterSidebar = () => (
      <aside className="h-full">
          <div className="flex items-center justify-between pb-4 border-b">
              <h3 className="text-lg font-semibold">Filters</h3>
              {activeFilterCount > 0 && (
                <Button variant="ghost" size="sm" onClick={resetFilters}>
                    <X className="mr-2 h-4 w-4" /> Reset
                </Button>
              )}
          </div>
          <ScrollArea className="h-[calc(100%-4rem)]">
            <div className="p-1">
                <Accordion type="multiple" defaultValue={['search', 'category', 'level', 'duration', 'rating']} className="w-full">
                    <AccordionItem value="search">
                        <AccordionTrigger className="py-3">Search <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent>
                           <div className="relative">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                              <Input 
                                  placeholder="Search courses..." 
                                  className="pl-10"
                                  value={searchTerm}
                                  onChange={(e) => setSearchTerm(e.target.value)}
                              />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="category">
                        <AccordionTrigger className="py-3">Category <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent className="space-y-2">
                            {uniqueCategories.map(category => (
                                <div key={category} className="flex items-center space-x-2">
                                    <Checkbox id={`cat-${category}`} checked={filters.category.includes(category)} onCheckedChange={() => handleMultiSelectFilterChange('category', category)} />
                                    <Label htmlFor={`cat-${category}`} className="font-normal">{category}</Label>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="level">
                        <AccordionTrigger className="py-3">Level <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent className="space-y-2">
                             {LEVEL_FILTERS.map(level => (
                                <div key={level} className="flex items-center space-x-2">
                                    <Checkbox id={`lvl-${level}`} checked={filters.level.includes(level)} onCheckedChange={() => handleMultiSelectFilterChange('level', level)} />
                                    <Label htmlFor={`lvl-${level}`} className="font-normal">{level}</Label>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="duration">
                        <AccordionTrigger className="py-3">Duration <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent>
                            <RadioGroup value={filters.duration} onValueChange={(v) => handleSingleSelectFilterChange('duration', v)} className="space-y-1">
                               {Object.entries(DURATION_FILTERS).map(([key, value]) => (
                                    <div key={key} className="flex items-center space-x-2">
                                        <RadioGroupItem value={key} id={`dur-${key}`} />
                                        <Label htmlFor={`dur-${key}`} className="font-normal">{value}</Label>
                                    </div>
                               ))}
                            </RadioGroup>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="rating">
                        <AccordionTrigger className="py-3">Rating <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent>
                            <RadioGroup value={filters.rating} onValueChange={(v) => handleSingleSelectFilterChange('rating', v)} className="space-y-1">
                               {Object.entries(RATING_FILTERS).map(([key, value]) => (
                                    <div key={key} className="flex items-center space-x-2">
                                        <RadioGroupItem value={key} id={`rat-${key}`} />
                                        <Label htmlFor={`rat-${key}`} className="font-normal">{value}</Label>
                                    </div>
                               ))}
                            </RadioGroup>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="instructor">
                        <AccordionTrigger className="py-3">Instructor <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent className="space-y-2">
                            {uniqueInstructors.map(instructor => (
                                <div key={instructor} className="flex items-center space-x-2">
                                    <Checkbox id={`inst-${instructor}`} checked={filters.instructor.includes(instructor)} onCheckedChange={() => handleMultiSelectFilterChange('instructor', instructor)} />
                                    <Label htmlFor={`inst-${instructor}`} className="font-normal">{instructor}</Label>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="price">
                        <AccordionTrigger className="py-3">Price <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" /></AccordionTrigger>
                        <AccordionContent className="space-y-2">
                             {PRICE_FILTERS.map(price => (
                                <div key={price} className="flex items-center space-x-2">
                                    <Checkbox id={`price-${price}`} checked={filters.price.includes(price)} onCheckedChange={() => handleMultiSelectFilterChange('price', price)} />
                                    <Label htmlFor={`price-${price}`} className="font-normal">{price}</Label>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
          </ScrollArea>
      </aside>
  );

  const renderView = () => {
    if (filteredCourses.length === 0) {
      return (
        <div className="text-center col-span-full py-20">
          <p className="text-xl font-semibold">No courses found</p>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
          <Button onClick={resetFilters} className="mt-4">Clear All Filters</Button>
        </div>
      );
    }
    
    switch (view) {
      case 'grid':
        return (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        );
      case 'list':
          return (
             <Accordion type="single" collapsible className="space-y-4">
                {filteredCourses.map(course => (
                     <AccordionItem value={`course-${course.id}`} key={course.id} className="border rounded-lg overflow-hidden bg-background">
                        <AccordionTrigger className="p-4 hover:no-underline hover:bg-accent/50 transition-colors">
                            <div className="flex flex-col sm:flex-row items-start gap-4 text-left w-full">
                                <Image
                                    src={course.imageUrl}
                                    alt={course.title}
                                    width={160}
                                    height={90}
                                    className="rounded-md object-cover w-full sm:w-40"
                                    data-ai-hint={course.imageHint}
                                />
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg">{course.title}</h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                                    <p className="text-xs text-muted-foreground mt-1">By {course.instructor}</p>
                                    <div className="flex items-center gap-2 flex-wrap mt-2">
                                        <Badge variant="secondary">{course.level}</Badge>
                                        <Badge variant="outline">{course.category}</Badge>
                                        <Badge variant="outline">{course.price}</Badge>
                                    </div>
                                </div>
                            </div>
                             <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                        </AccordionTrigger>
                        <AccordionContent>
                           {renderCourseContent(course)}
                        </AccordionContent>
                    </AccordionItem>
                ))}
             </Accordion>
          );
      case 'table':
        return (
            <UiTable>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[40%]">Course</TableHead>
                        <TableHead>Instructor</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead className="text-right">Rating</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredCourses.map(course => (
                         <Collapsible key={course.id} asChild>
                            <>
                                <CollapsibleTrigger asChild>
                                    <TableRow className="cursor-pointer hover:bg-muted/50">
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Image src={course.imageUrl} alt={course.title} width={100} height={56} className="rounded-md object-cover hidden md:block" data-ai-hint={course.imageHint}/>
                                                <div className="flex-1">
                                                    <span className="font-medium">{course.title}</span>
                                                    <p className="text-xs text-muted-foreground hidden lg:block">{course.category}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{course.instructor}</TableCell>
                                        <TableCell>{course.level}</TableCell>
                                        <TableCell><Badge variant={course.price === 'Free' ? 'default' : 'secondary'}>{course.price}</Badge></TableCell>
                                        <TableCell className="text-right font-medium">{course.rating.toFixed(1)}</TableCell>
                                    </TableRow>
                                </CollapsibleTrigger>
                                <CollapsibleContent asChild>
                                    <tr>
                                        <td colSpan={5}>
                                            {renderCourseContent(course)}
                                        </td>
                                    </tr>
                                </CollapsibleContent>
                            </>
                        </Collapsible>
                    ))}
                </TableBody>
            </UiTable>
        );
    }
  };

  return (
    <div className="space-y-8">
        <div className="flex justify-between items-start">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Explore Courses</h2>
                <p className="mt-2 text-muted-foreground">
                    Find your next learning adventure from our curated catalog.
                </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
                <Button variant={view === 'grid' ? 'default' : 'outline'} size="icon" onClick={() => setView('grid')} aria-label="Grid view">
                    <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button variant={view === 'list' ? 'default' : 'outline'} size="icon" onClick={() => setView('list')} aria-label="List view">
                    <List className="h-4 w-4" />
                </Button>
                <Button variant={view === 'table' ? 'default' : 'outline'} size="icon" onClick={() => setView('table')} aria-label="Table view">
                  <TableIcon className="h-4 w-4" />
                </Button>
            </div>
        </div>
        
        <div className="flex gap-8">
            <div className="hidden lg:block w-64 xl:w-72 flex-shrink-0">
                <FilterSidebar />
            </div>

            <main className="flex-1">
                <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4 mb-4">
                    <div className="relative w-full sm:max-w-xs lg:hidden">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                            placeholder="Search courses..." 
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-center">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="lg:hidden">
                                    <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-full max-w-sm p-6">
                                <FilterSidebar />
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
                 {renderView()}
            </main>
        </div>
    </div>
  );
}
