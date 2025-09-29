
'use client';

import { useState } from 'react';
import { CourseCard } from '@/components/course-card';
import { courses as allCourses } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Search, ChevronDown } from 'lucide-react';
import type { Course } from '@/lib/types';

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ category: string[], instructor: string[] }>({
    category: [],
    instructor: [],
  });

  const uniqueCategories = [...new Set(allCourses.map(course => course.category))];
  const uniqueInstructors = [...new Set(allCourses.map(course => course.instructor))];

  const handleFilterChange = (type: 'category' | 'instructor', value: string) => {
    setFilters(prev => {
        const currentValues = prev[type];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        return { ...prev, [type]: newValues };
    });
  };

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filters.category.length === 0 || filters.category.includes(course.category);
    
    const matchesInstructor = filters.instructor.length === 0 || filters.instructor.includes(course.instructor);

    return matchesSearch && matchesCategory && matchesInstructor;
  });

  return (
    <div className="space-y-8">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Explore Courses</h2>
            <p className="mt-2 text-muted-foreground">
                Find your next learning adventure from our curated catalog.
            </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for courses..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto">
                      Category <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {uniqueCategories.map(category => (
                         <DropdownMenuCheckboxItem
                            key={category}
                            checked={filters.category.includes(category)}
                            onCheckedChange={() => handleFilterChange('category', category)}
                        >
                            {category}
                        </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto">
                      Instructor <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Filter by Instructor</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {uniqueInstructors.map(instructor => (
                         <DropdownMenuCheckboxItem
                            key={instructor}
                            checked={filters.instructor.includes(instructor)}
                            onCheckedChange={() => handleFilterChange('instructor', instructor)}
                        >
                            {instructor}
                        </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
       {filteredCourses.length === 0 && (
            <div className="text-center col-span-full py-10">
                <p className="text-lg font-semibold">No courses found</p>
                <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
            </div>
        )}
    </div>
  );
}
