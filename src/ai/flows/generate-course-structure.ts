
'use server';

/**
 * @fileOverview An AI agent for generating course structures.
 *
 * - generateCourseStructure - A function that generates a course structure based on a topic.
 * - GenerateCourseStructureInput - The input type for the generateCourseStructure function.
 * - GenerateCourseStructureOutput - The return type for the generateCoursestructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCourseStructureInputSchema = z.object({
  topic: z.string().describe('The topic of the course.'),
});
export type GenerateCourseStructureInput = z.infer<typeof GenerateCourseStructureInputSchema>;

const GenerateCourseStructureOutputSchema = z.object({
  title: z.string().describe("A concise and engaging title for the course."),
  description: z.string().describe("A one-paragraph description of the course, explaining what students will learn."),
  modules: z.array(z.object({
    title: z.string().describe("The title of the module."),
    lessons: z.array(z.object({
      title: z.string().describe("The title of the lesson."),
      type: z.enum(['video', 'text', 'quiz', 'roleplay', 'flashcard', 'drag-and-drop', 'html-package', 'ordering', 'matching', 'hotspot', 'fill-in-the-blanks', 'word-bank', 'numeric-entry']).describe("The type of lesson. Default to 'text' or 'video' unless a quiz or interactive exercise is explicitly appropriate for the topic. Multiple-choice or similar questions should be grouped into a single 'quiz' lesson.")
    })).describe("An array of lesson ideas for the module.")
  })).describe("An array of modules for the course structure.")
});
export type GenerateCourseStructureOutput = z.infer<typeof GenerateCourseStructureOutputSchema>;

export async function generateCourseStructure(
  input: GenerateCourseStructureInput
): Promise<GenerateCourseStructureOutput> {
  return generateCourseStructureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCourseStructurePrompt',
  input: {schema: GenerateCourseStructureInputSchema},
  output: {schema: GenerateCourseStructureOutputSchema},
  prompt: `You are an expert instructional designer. Your task is to generate a complete course structure based on a given topic.

You must create a concise and engaging title for the course, a one-paragraph description, and a series of modules. Each module must contain a set of specific lesson ideas.

For each lesson, you must decide the most appropriate type. Use 'video' for lectures or demonstrations, 'text' for reading materials. If you need to ask questions (like multiple choice, fill in the blank, etc.), group them together into a single 'quiz' lesson. Use other interactive types for specific, engaging activities.

Available lesson types are: 'video', 'text', 'quiz', 'roleplay', 'flashcard', 'drag-and-drop', 'html-package', 'ordering', 'matching', 'hotspot', 'fill-in-the-blanks', 'word-bank', 'numeric-entry'.

Topic: {{{topic}}}
`,
});

const generateCourseStructureFlow = ai.defineFlow(
  {
    name: 'generateCourseStructureFlow',
    inputSchema: GenerateCourseStructureInputSchema,
    outputSchema: GenerateCourseStructureOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
