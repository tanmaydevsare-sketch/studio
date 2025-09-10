
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Search, Mail, Link as LinkIcon, ChevronDown, User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

const students = [
  {
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    enrolledOn: '2023-08-15',
    courses: ['Intro to Web Dev', 'Advanced JavaScript'],
    progress: 75,
    avatar: 'https://picsum.photos/seed/student1/100/100',
  },
  {
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    enrolledOn: '2023-09-01',
    courses: ['UX Design Fundamentals'],
    progress: 40,
    avatar: 'https://picsum.photos/seed/student2/100/100',
  },
  {
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    enrolledOn: '2023-09-20',
    courses: ['Intro to Web Dev'],
    progress: 95,
    avatar: 'https://picsum.photos/seed/student3/100/100',
  },
    {
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    enrolledOn: '2023-10-05',
    courses: ['Advanced JavaScript'],
    progress: 20,
    avatar: 'https://picsum.photos/seed/student4/100/100',
  },
];

export default function MyStudentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">My Students</h2>
        <p className="mt-2 text-muted-foreground">
          Manage, communicate with, and track the progress of your students.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Directory</CardTitle>
          <CardDescription>A complete roster of every student enrolled in your courses.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search students by name or email..." className="pl-10" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  Filter Courses <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Filter by Course</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Intro to Web Dev</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Advanced JavaScript</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>UX Design Fundamentals</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
             <Button className="w-full sm:w-auto">
              <Mail className="mr-2 h-4 w-4" /> Email Selected
            </Button>
          </div>

          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Avatar</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Enrolled Courses</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map(student => (
                  <TableRow key={student.email}>
                    <TableCell>
                       <Avatar className="h-10 w-10">
                          <AvatarImage src={student.avatar} alt={student.name} />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{student.name}</div>
                      <div className="text-sm text-muted-foreground">{student.email}</div>
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center gap-2">
                         <Progress value={student.progress} className="h-2 w-[100px]" />
                         <span className="text-sm font-medium">{student.progress}%</span>
                       </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {student.courses.map(course => (
                          <Badge key={course} variant="secondary" className="font-normal">{course}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm"><UserIcon className="mr-2 h-4 w-4" />View Profile</Button>
                        <Button variant="outline" size="icon" className="h-9 w-9"><Mail className="h-4 w-4" /></Button>
                        <Button variant="outline" size="icon" className="h-9 w-9"><LinkIcon className="h-4 w-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
