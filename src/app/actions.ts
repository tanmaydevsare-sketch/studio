'use server';

import { generateCourseStructure, GenerateCourseStructureOutput } from '@/ai/flows/generate-course-structure';
import { z } from 'zod';

const courseIdeaSchema = z.object({
  topic: z.string().min(3, { message: 'Topic must be at least 3 characters long.' }),
});

export type CourseIdeaState = {
  message?: string;
  courseStructure?: GenerateCourseStructureOutput;
  errors?: {
    topic?: string[];
  };
};

export async function getCourseIdea(prevState: CourseIdeaState, formData: FormData): Promise<CourseIdeaState> {
  const validatedFields = courseIdeaSchema.safeParse({
    topic: formData.get('topic'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }

  try {
    const courseStructure = await generateCourseStructure({ topic: validatedFields.data.topic });
    return { message: 'Successfully generated course structure.', courseStructure };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while generating the course idea. Please try again.' };
  }
}
