'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant tags for a blog post based on its content.
 *
 * - suggestBlogTags - A function that takes blog post content as input and returns a list of suggested tags.
 * - SuggestBlogTagsInput - The input type for the suggestBlogTags function.
 * - SuggestBlogTagsOutput - The return type for the suggestBlogTags function.
 */
import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SuggestBlogTagsInputSchema = z.object({
  content: z
    .string()
    .describe('The content of the blog post to suggest tags for.'),
});
export type SuggestBlogTagsInput = z.infer<typeof SuggestBlogTagsInputSchema>;

const SuggestBlogTagsOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of suggested tags for the blog post.'),
});
export type SuggestBlogTagsOutput = z.infer<typeof SuggestBlogTagsOutputSchema>;

export async function suggestBlogTags(input: SuggestBlogTagsInput): Promise<SuggestBlogTagsOutput> {
  return suggestBlogTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBlogTagsPrompt',
  input: {schema: SuggestBlogTagsInputSchema},
  output: {schema: SuggestBlogTagsOutputSchema},
  prompt: `You are an SEO expert. Given the content of a blog post, suggest relevant tags to improve SEO.

Content: {{{content}}}

Suggest at least 5 tags.`,
});

const suggestBlogTagsFlow = ai.defineFlow(
  {
    name: 'suggestBlogTagsFlow',
    inputSchema: SuggestBlogTagsInputSchema,
    outputSchema: SuggestBlogTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
