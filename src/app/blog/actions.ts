"use server";

import { suggestBlogTags, type SuggestBlogTagsInput, type SuggestBlogTagsOutput } from "@/ai/flows/suggest-blog-tags";

export type { SuggestBlogTagsInput, SuggestBlogTagsOutput };

export async function handleSuggestTags(input: SuggestBlogTagsInput): Promise<SuggestBlogTagsOutput> {
  // Use the real Genkit flow now
  return suggestBlogTags(input);
}
