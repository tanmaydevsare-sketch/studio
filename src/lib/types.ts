export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  type: 'video' | 'text' | 'quiz' | 'roleplay' | 'scenario';
  content: string;
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Course = {
  id:string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  modules: Module[];
};

export type UserCourseProgress = {
  courseId: string;
  completedLessons: string[];
  totalLessons: number;
};
