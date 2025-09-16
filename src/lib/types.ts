

export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  type: 'video' | 'text' | 'assessment' | 'roleplay' | 'flashcard' | 'drag-and-drop' | 'html-package' | 'ordering' | 'matching' | 'hotspot' | 'fill-in-the-blanks' | 'word-bank' | 'numeric-entry';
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

export type AssessmentQuestionOption = {
    id: string;
    text: string;
}

export type AssessmentQuestion = {
    id: string;
    question: string;
    type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay' | 'matching' | 'ordering' | 'fill-in-the-blanks' | 'word-bank' | 'numeric-entry';
    points: number;
    options?: AssessmentQuestionOption[]; // for multiple-choice
    correctOptionId?: string; // for multiple-choice
    answer?: boolean; // for true-false
}


export type Assessment = {
    id: string;
    title: string;
    questions: AssessmentQuestion[];
}

export type Course = {
  id:string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  modules: Module[];
  assessments?: Assessment[];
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
