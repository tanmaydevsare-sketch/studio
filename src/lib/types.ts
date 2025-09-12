
export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  type: 'video' | 'text' | 'quiz' | 'roleplay' | 'scenario' | 'flashcard' | 'drag-and-drop';
  content: string;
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

export type Course = {
  id:string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  imageUrl: string;
  imageHint: string;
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
