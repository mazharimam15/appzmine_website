import { BlogEditor } from "@/components/blog/blog-editor";
import { Separator } from "@/components/ui/separator";

export default function NewBlogPostPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-8 lg:px-16">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Create New Post</h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Craft your next masterpiece. Write your content and get AI-powered tag suggestions.
        </p>
      </div>
      <Separator className="mb-8" />
      <BlogEditor />
    </div>
  );
}
