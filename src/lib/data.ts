

import type { Course, UserCourseProgress, Gradebook, StudentGrade, Examination, RecommendedLink, Assignment } from '@/lib/types';
import { addDays } from 'date-fns';

const now = new Date();

export const courses: Course[] = [
  {
    id: 'intro-to-web-dev',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.',
    instructor: 'Jane Doe',
    category: 'Programming',
    imageUrl: 'https://picsum.photos/seed/webdev/600/400',
    imageHint: 'web development',
    level: 'Beginner',
    duration: 120, // 2 hours
    price: 'Paid',
    rating: 4.7,
    modules: [
      {
        id: 'module-1',
        title: 'Module 1: Getting Started with HTML',
        lessons: [
          { id: 'html-1', title: 'HTML Basics', duration: 15, type: 'video', content: {} },
          { id: 'html-2', title: 'Structuring Documents', duration: 20, type: 'text', content: {} },
          { id: 'html-3', title: 'Quiz: HTML Fundamentals', duration: 10, type: 'quiz', content: {} },
        ],
      },
      {
        id: 'module-2',
        title: 'Module 2: Styling with CSS',
        lessons: [
          { id: 'css-1', title: 'CSS Selectors', duration: 18, type: 'video', content: {} },
          { id: 'css-2', title: 'The Box Model', duration: 22, type: 'text', content: {} },
          { id: 'css-3', title: 'AI Roleplay: Client Negotiation', duration: 15, type: 'roleplay', content: {} },
        ],
      },
    ],
  },
  {
    id: 'advanced-javascript',
    title: 'Advanced JavaScript Concepts',
    description: 'Dive deep into asynchronous programming, functional patterns, and the latest ES features.',
    instructor: 'John Smith',
    category: 'Programming',
    imageUrl: 'https://picsum.photos/seed/js/600/400',
    imageHint: 'javascript code',
    level: 'Advanced',
    duration: 180, // 3 hours
    price: 'Paid',
    rating: 4.9,
    modules: [
        {
            id: 'js-module-1',
            title: 'Module 1: Asynchronous JavaScript',
            lessons: [
              { id: 'js-1', title: 'Promises and Async/Await', duration: 25, type: 'video', content: {} },
              { id: 'js-2', title: 'Event Loop', duration: 15, type: 'text', content: {} },
            ],
        },
    ],
  },
  {
    id: 'ux-design-fundamentals',
    title: 'UX Design Fundamentals',
    description: 'Master the principles of user experience design to create intuitive and delightful products.',
    instructor: 'Alice Johnson',
    category: 'Design',
    imageUrl: 'https://picsum.photos/seed/ux/600/400',
    imageHint: 'design wireframe',
    level: 'Intermediate',
    duration: 50, // 50 minutes
    price: 'Free',
    rating: 4.2,
    modules: [],
  },
];

export const userProgress: UserCourseProgress[] = [
  {
    courseId: 'intro-to-web-dev',
    completedLessons: ['html-1', 'html-2'],
    totalLessons: 6,
  },
  {
    courseId: 'advanced-javascript',
    completedLessons: ['js-1'],
    totalLessons: 2,
  },
];

export let examinations: Examination[] = [
  {
    id: 'exam-1',
    courseId: 'intro-to-web-dev',
    instructorId: 'Jane Doe',
    title: 'Mid-term Exam: Web Dev Fundamentals',
    proctored: true,
    dueDate: 'Tomorrow',
    status: 'upcoming',
    questions: [
      { id: 'q1', type: 'multiple-choice', question: 'What does HTML stand for?', options: [{id: 'o1', text: 'HyperText Markup Language'}], points: 5, correctOptionId: 'o1'},
      { id: 'q2', type: 'true-false', question: 'CSS is a programming language.', answer: false, points: 5}
    ]
  },
  {
    id: 'exam-2',
    courseId: 'advanced-javascript',
    instructorId: 'John Smith',
    title: 'Quiz: Advanced JavaScript',
    proctored: false,
    dueDate: 'In 3 days',
    status: 'upcoming',
    questions: [
      { id: 'q3', type: 'short-answer', question: 'What is a closure in JavaScript?', points: 10}
    ]
  },
  {
    id: 'exam-3',
    courseId: 'intro-to-web-dev',
    instructorId: 'Jane Doe',
    title: 'HTML Basics Quiz',
    proctored: false,
    dueDate: '2 days ago',
    status: 'past-due',
    questions: []
  },
  {
    id: 'exam-4',
    courseId: 'intro-to-web-dev',
    instructorId: 'Jane Doe',
    title: 'HTML Final Project',
    proctored: false,
    submittedDate: 'Last week',
    status: 'completed',
    grade: '95%',
    questions: []
  },
  {
    id: 'exam-5',
    courseId: '', // Standalone exam
    instructorId: 'Jane Doe',
    title: 'Standalone Paid Exam',
    proctored: false,
    status: 'upcoming',
    price: 19.99,
    questions: [
        { id: 'q4', type: 'true-false', question: 'Is this a standalone exam?', answer: true, points: 10 }
    ]
  },
];

export const assignments: Assignment[] = [
    {
        id: 'asg-1',
        title: 'Final Project: Build a Portfolio Website',
        courseId: 'intro-to-web-dev',
        dueDate: addDays(now, 7).toISOString(),
        points: 100,
        submissions: [
            { studentId: 's1', status: 'graded', submittedAt: addDays(now, -1).toISOString(), grade: 95 },
            { studentId: 's2', status: 'submitted', submittedAt: new Date().toISOString() },
            { studentId: 's3', status: 'pending' },
            { studentId: 's4', status: 'late', submittedAt: addDays(now, 1).toISOString() },
        ]
    },
    {
        id: 'asg-2',
        title: 'Async/Await Practical Exercise',
        courseId: 'advanced-javascript',
        dueDate: addDays(now, 14).toISOString(),
        points: 50,
        submissions: [
            { studentId: 's1', status: 'submitted', submittedAt: new Date().toISOString() },
            { studentId: 's4', status: 'pending' },
        ]
    }
]

export const gradebookData: Gradebook[] = [
  {
    courseId: 'intro-to-web-dev',
    courseName: 'Introduction to Web Development',
    classAverage: 88,
    completionRate: 75,
    students: [
      { id: 's1', name: 'Alice Johnson', avatar: 'https://picsum.photos/seed/student1/100/100', progress: 90, averageScore: 92, gradedAssignments: 5 },
      { id: 's2', name: 'Bob Williams', avatar: 'https://picsum.photos/seed/student2/100/100', progress: 75, averageScore: 85, gradedAssignments: 4 },
      { id: 's3', name: 'Charlie Brown', avatar: 'https://picsum.photos/seed/student3/100/100', progress: 100, averageScore: 95, gradedAssignments: 5 },
      { id: 's4', name: 'Diana Prince', avatar: 'https://picsum.photos/seed/student4/100/100', progress: 40, averageScore: 88, gradedAssignments: 2 },
    ]
  },
  {
    courseId: 'advanced-javascript',
    courseName: 'Advanced JavaScript Concepts',
    classAverage: 91,
    completionRate: 60,
    students: [
        { id: 's1', name: 'Alice Johnson', avatar: 'https://picsum.photos/seed/student1/100/100', progress: 60, averageScore: 94, gradedAssignments: 3 },
        { id: 's4', name: 'Diana Prince', avatar: 'https://picsum.photos/seed/student4/100/100', progress: 20, averageScore: 89, gradedAssignments: 1 },
    ]
  },
  {
    courseId: 'ux-design-fundamentals',
    courseName: 'UX Design Fundamentals',
    classAverage: 0,
    completionRate: 0,
    students: []
  },
];


export const recommendedLinks: RecommendedLink[] = [
    {
        id: 'link-1',
        courseId: 'intro-to-web-dev',
        title: 'MDN Web Docs: HTML',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
        description: 'The ultimate resource for HTML, from the creators of Firefox. A must-read for any web developer.',
        instructor: 'Jane Doe'
    },
    {
        id: 'link-2',
        courseId: 'intro-to-web-dev',
        title: 'CSS-Tricks: A Guide to Flexbox',
        url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
        description: 'An excellent visual guide to understanding and using CSS Flexbox for layout.',
        instructor: 'Jane Doe'
    },
    {
        id: 'link-3',
        courseId: 'advanced-javascript',
        title: 'JavaScript.info: Promises, async/await',
        url: 'https://javascript.info/async',
        description: 'A deep and clear explanation of asynchronous programming in JavaScript.',
        instructor: 'John Smith'
    }
];
