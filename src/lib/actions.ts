'use server'

import { generateProjectSummary } from '@/ai/flows/generate-project-summary.flow';
import { z } from 'zod';
import { experimental_streamText } from 'ai';

const schema = z.object({
  projectDescription: z.string().min(1, { message: 'Project description is required.' }),
});

type State = {
  success: boolean;
  message: string | null;
}

export async function getAiSummary(prevState: State | null, formData: FormData): Promise<State> {
  const validatedFields = schema.safeParse({
    projectDescription: formData.get('projectDescription'),
  });

  if (!validatedFields.success) {
    return { 
        success: false,
        message: validatedFields.error.flatten().fieldErrors.projectDescription?.[0] ?? 'Invalid input.'
    };
  }

  try {
    const result = await generateProjectSummary(validatedFields.data);
    if (result.summary) {
        return { success: true, message: result.summary };
    }
    return { success: false, message: 'AI model did not return a summary.' };
  } catch (error) {
    console.error('Error generating summary:', error);
    return { success: false, message: 'An unexpected error occurred while generating the summary. Please try again later.' };
  }
}
