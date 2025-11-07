

export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  type: 'video' | 'text' | 'quiz' | 'roleplay' | 'flashcard' | 'drag-and-drop' | 'html-package' | 'ordering' | 'matching' | 'hotspot' | 'fill-in-the-blanks' | 'word-bank' | 'numeric-entry' | 'written';
  content: any; // Can be a string for text, or a structured object for other types
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Badge = {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
}

export type ExaminationQuestionOption = {
    id: string;
    text: string;
}

export type ExaminationQuestion = {
    id: string;
    question: string;
    type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay' | 'matching' | 'ordering' | 'fill-in-the-blanks' | 'word-bank' | 'numeric-entry';
    points: number;
    options?: ExaminationQuestionOption[]; // for multiple-choice
    correctOptionId?: string; // for multiple-choice
    answer?: boolean; // for true-false
}


export type Examination = {
    id: string;
    title: string;
    questions: ExaminationQuestion[];
    proctored?: boolean;
    courseId: string;
    instructorId?: string;
    dueDate?: string;
    status: 'upcoming' | 'past-due' | 'completed';
    grade?: string;
    submittedDate?: string;
    price?: number;
}

export type Submission = {
    studentId: string;
    status: 'submitted' | 'late' | 'pending' | 'graded';
    submittedAt?: string; // ISO String
    grade?: number;
    feedback?: string;
}

export type Assignment = {
    id: string;
    title: string;
    courseId: string;
    dueDate: string; // ISO String
    points: number;
    submissions: Submission[];
}


export type Course = {
  id:string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: number; // total course duration in minutes
  price: 'Free' | 'Paid';
  rating: number; // from 1 to 5
  modules: Module[];
  gamification?: {
    pointsEnabled: boolean;
    leaderboardEnabled: boolean;
    pointsPerLesson: number;
    pointsPerQuiz: number;
    pointsPerRoleplay: number;
    badges: Badge[];
  }
};

export type UserCourseProgress = {
  courseId: string;
  completedLessons: string[];
  totalLessons: number;
};

export type StudentGrade = {
    id: string;
    name: string;
    avatar: string;
    progress: number;
    averageScore: number;
    gradedAssignments: number;
}

export type Gradebook = {
    courseId: string;
    courseName: string;
    classAverage: number;
    completionRate: number;
    students: StudentGrade[];
}

export type SavedCertificateTemplate = {
  id: string;
  name: string;
  imageUrl: string;
  imageHint: string;
}

export type RecommendedLink = {
  id: string;
  courseId: string;
  title: string;
  url: string;
  description: string;
  instructor: string;
}

export type Testimonial = {
    id: string;
    studentName: string;
    quote: string;
};

export type FeaturedItem = {
    id: string;
    title: string;
    url: string;
    imageUrl?: string;
    imageHint?: string;
};

export type InstructorWebsiteData = {
    instructorId: string;
    instructorName: string;
    profileImageUrl: string;
    logoUrl?: string;
    tagline: string;
    heroHeadline: string;
    heroSubheadline: string;
    aboutMe: string;
    courses: Course[];
    resumeUrl?: string;
    contactEmail?: string;
    socials: {
        twitter: string;
        linkedin: string;
        youtube: string;
    };
    testimonials: Testimonial[];
    featuredOn: FeaturedItem[];
    featuredContent: FeaturedItem[];
};
