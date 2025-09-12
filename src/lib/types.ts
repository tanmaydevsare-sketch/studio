

export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  type: 'video' | 'text' | 'quiz' | 'roleplay' | 'interactive-video' | 'flashcard' | 'drag-and-drop' | 'html-package' | 'scenario';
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
    isCorrect: boolean;
}

export type AssessmentQuestion = {
    id: string;
    question: string;
    type: 'multiple-choice';
    options: AssessmentQuestionOption[];
    points: number;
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
