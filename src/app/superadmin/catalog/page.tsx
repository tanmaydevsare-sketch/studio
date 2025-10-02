
'use client';

import { useState } from 'react';
import {
  BookOpen,
  Search,
  MoreHorizontal,
  ChevronDown,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';

const allCourses = [
  {
    id: 'course-1',
    title: 'Introduction to Web Development',
    instructor: 'Jane Doe',
    institution: 'Northwood University',
    category: 'Programming',
    status: 'Published',
    imageUrl: 'https://picsum.photos/seed/course1/100/100',
  },
  {
    id: 'course-2',
    title: 'Advanced JavaScript Concepts',
    instructor: 'John Smith',
    institution: 'Southlake College',
    category: 'Programming',
    status: 'Published',
    imageUrl: 'https://picsum.photos/seed/course2/100/100',
  },
  {
    id: 'course-3',
    title: 'UX Design Fundamentals',
    instructor: 'Alice Johnson',
    institution: 'Westfield Academy',
    category: 'Design',
    status: 'Draft',
    imageUrl: 'https://picsum.photos/seed/course3/100/100',
  },
];

export default function GlobalCatalogPage() {
  const [courses, setCourses] = useState(allCourses);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
          Global Catalog
        </h2>
        <p className="mt-2 text-muted-foreground">
          View and manage all courses across the entire platform.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6" />
                Platform Course Catalog
              </CardTitle>
              <CardDescription>
                A directory of every course on the Academix platform.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search all courses..."
                  className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    Filter Institution <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Filter by Institution</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem>
                    Northwood University
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>
                    Southlake College
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>
                    Westfield Academy
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Instructor</TableHead>
                <TableHead>Institution</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map(course => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={course.imageUrl}
                        alt={course.title}
                        width={40}
                        height={40}
                        className="rounded-md"
                      />
                      <span className="font-medium">{course.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>{course.instructor}</TableCell>
                  <TableCell>{course.institution}</TableCell>
                  <TableCell>{course.category}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        course.status === 'Published'
                          ? 'default'
                          : 'secondary'
                      }
                    >
                      {course.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Course</DropdownMenuItem>
                        <DropdownMenuItem>Unpublish</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          Archive
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
