'use server';

/**
 * @fileOverview An AI agent for generating course structures.
 *
 * - generateCourseStructure - A function that generates a course structure based on a topic.
 * - GenerateCourseStructureInput - The input type for the generateCourseStructure function.
 * - GenerateCourseStructureOutput - The return type for the generateCourseStructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCourseStructureInputSchema = z.object({
  topic: z.string().describe('The topic of the course.'),
});
export type GenerateCourseStructureInput = z.infer<typeof GenerateCourseStructureInputSchema>;

const GenerateCourseStructureOutputSchema = z.object({
  courseStructure: z
    .string()
    .describe('The suggested course structure with modules and lesson ideas.'),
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
  prompt: `You are an experienced instructional designer. Please provide a suggested course structure with modules and lesson ideas for the following topic:

Topic: {{{topic}}}

Course Structure:`,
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
