
"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { handleSuggestTags } from "@/app/blog/actions";
import { useState, useCallback, useEffect } from "react";
import { Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { HoverBorderGradient } from "../ui/hover-border-gradient";

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

const blogPostSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  content: z.string().min(100, "Content must be at least 100 characters."),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

type BlogPostFormValues = z.infer<typeof blogPostSchema>;

export function BlogEditor() {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: {
      title: "",
      content: "",
      seoTitle: "",
      seoDescription: "",
      tags: [],
    },
  });

  const contentValue = useWatch({
    control: form.control,
    name: "content",
  });
  
  const debouncedContent = useDebounce(contentValue, 1000);

  const onSuggestTags = useCallback(async (content: string) => {
    if (content.length < 50) {
       // Silently fail or show a subtle hint, but don't toast on auto-trigger
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await handleSuggestTags({ content });
      if (result.tags) {
        // Filter out tags that are already in use
        const currentTags = form.getValues("tags") || [];
        const newSuggestions = result.tags.filter(t => !currentTags.includes(t));
        setSuggestedTags(newSuggestions);
      } else {
         toast({ title: "Error", description: "Could not suggest tags.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "An unexpected error occurred.", variant: "destructive" });
    } finally {
      setIsSuggesting(false);
    }
  }, [toast, form]);

  useEffect(() => {
    if (debouncedContent && debouncedContent.length > 50) {
      onSuggestTags(debouncedContent);
    }
  }, [debouncedContent, onSuggestTags]);

  const addTag = (tag: string) => {
    const currentTags = form.getValues("tags") || [];
    if (!currentTags.includes(tag)) {
      form.setValue("tags", [...currentTags, tag]);
      setSuggestedTags(prev => prev.filter(t => t !== tag));
    }
  };
  
  const removeTag = (tagToRemove: string) => {
    const currentTags = form.getValues("tags") || [];
    form.setValue("tags", currentTags.filter(tag => tag !== tagToRemove));
  };

  const onSubmit = (data: BlogPostFormValues) => {
    console.log(data);
    toast({ title: "Post Submitted!", description: "Check the console for form data." });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Blog Post Details</CardTitle>
            <CardDescription>Fill in the main content for your blog post.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Post Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Your amazing post title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell your story..." className="min-h-[300px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO & Tags</CardTitle>
            <CardDescription>Manage your post's SEO settings and tags.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <FormLabel>Tags</FormLabel>
                {isSuggesting && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
              </div>
              <div className="flex flex-wrap gap-2 mb-4 min-h-[24px]">
                {form.watch("tags")?.map(tag => (
                   <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => removeTag(tag)}>
                    {tag} &times;
                  </Badge>
                ))}
              </div>
              <FormDescription>
                AI will automatically suggest tags as you write.
              </FormDescription>

              {suggestedTags.length > 0 && (
                <div className="pt-4">
                  <p className="text-sm font-medium mb-2">Click a tag to add it:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedTags.map(tag => (
                      <Badge key={tag} className="cursor-pointer" onClick={() => addTag(tag)}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <FormField
              control={form.control}
              name="seoTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SEO Title</FormLabel>
                  <FormControl>
                    <Input placeholder="SEO-friendly title" {...field} />
                  </FormControl>
                  <FormDescription>A custom title for search engine results.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="seoDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SEO Meta Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A concise summary for search engines." {...field} />
                  </FormControl>
                   <FormDescription>Keep it under 160 characters for best results.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            type="button"
            className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2"
          >
            <span>Save Draft</span>
          </HoverBorderGradient>
          <HoverBorderGradient
            containerClassName="rounded-full"
            as="button"
            type="submit"
            className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2"
          >
            <span>Publish Post</span>
          </HoverBorderGradient>
        </div>
      </form>
    </Form>
  );
}
