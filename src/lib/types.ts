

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
}

export type AssessmentQuestion = {
    id: string;
    question: string;
    type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay' | 'matching' | 'ordering' | 'fill-in-the-blanks';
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

// --- Scenario Builder Types ---

export type ScenarioAction = {
  type: 'goToScene';
  targetSceneId: string;
} | {
  type: 'setVariable';
  variable: string;
  value: string | number | boolean;
};

export type ScenarioObject = {
  id: string;
  type: 'text' | 'button' | 'image' | 'character' | 'hotspot' | 'input';
  content: string; // Text for text/button, URL for image, Name for character, Placeholder for input
  x: number;
  y: number;
  width: number;
  height: number;
  action?: ScenarioAction;
  // Character specific
  pose?: string; // e.g., 'neutral', 'happy'
  // Input specific
  variableName?: string; // Variable to store input value
};

export type Scene = {
  id: string;
  name: string;
  objects: Record<string, ScenarioObject>;
  objectOrder: string[]; // Array of object IDs to determine z-index
};

export type ScenarioContent = {
  scenes: Record<string, Scene>;
  startSceneId: string;
  variables: Record<string, 'string' | 'number' | 'boolean'>;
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
