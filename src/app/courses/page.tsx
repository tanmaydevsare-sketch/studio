
'use client';

import { useState } from 'react';
import { CourseCard } from '@/components/course-card';
import { courses as allCourses } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuRadioGroup, DropdownMenuRadioItem } from '@/components/ui/dropdown-menu';
import { Search, ChevronDown } from 'lucide-react';
import type { Course } from '@/lib/types';

const DURATION_FILTERS = {
    'under-1': 'Under 1 hour',
    '1-to-3': '1-3 hours',
    '3-plus': '3+ hours'
};

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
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
  const uniqueLevels = ['Beginner', 'Intermediate', 'Advanced'];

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

  return (
    <div className="space-y-8">
        <div>
            <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Explore Courses</h2>
            <p className="mt-2 text-muted-foreground">
                Find your next learning adventure from our curated catalog.
            </p>
        </div>
        
        <div className="space-y-4">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for courses..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex flex-wrap gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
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
                            onCheckedChange={() => handleMultiSelectFilterChange('category', category)}
                        >
                            {category}
                        </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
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
                            onCheckedChange={() => handleMultiSelectFilterChange('instructor', instructor)}
                        >
                            {instructor}
                        </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                 <DropdownMenu>
                  <DropdownMenuTrigger asChild><Button variant="outline">Level <ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Filter by Level</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {uniqueLevels.map(level => (
                      <DropdownMenuCheckboxItem key={level} checked={filters.level.includes(level)} onCheckedChange={() => handleMultiSelectFilterChange('level', level)}>{level}</DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild><Button variant="outline">Price <ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Filter by Price</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {['Paid', 'Free'].map(price => (
                      <DropdownMenuCheckboxItem key={price} checked={filters.price.includes(price)} onCheckedChange={() => handleMultiSelectFilterChange('price', price)}>{price}</DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="outline">Rating <ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by Rating</DropdownMenuLabel>
                        <DropdownMenuRadioGroup value={filters.rating} onValueChange={(v) => handleSingleSelectFilterChange('rating', v)}>
                            <DropdownMenuRadioItem value="4.5">4.5 stars & up</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="4.0">4.0 stars & up</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="3.5">3.5 stars & up</DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="outline">Duration <ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by Duration</DropdownMenuLabel>
                        <DropdownMenuRadioGroup value={filters.duration} onValueChange={(v) => handleSingleSelectFilterChange('duration', v)}>
                           {Object.entries(DURATION_FILTERS).map(([key, value]) => (
                                <DropdownMenuRadioItem key={key} value={key}>{value}</DropdownMenuRadioItem>
                           ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

                 <Button variant="ghost" onClick={resetFilters}>Reset Filters</Button>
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

    