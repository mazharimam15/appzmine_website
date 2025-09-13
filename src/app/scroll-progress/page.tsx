"use client"
import ScrollProgress from "@/components/ui/scroll-progress";
import { cn } from "@/lib/utils";

const dummyContent = Array.from({ length: 10 }, (_, i) => (
  <p key={i} className="mb-4 text-muted-foreground">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam
    lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra
    nec consectetur ante hendrerit. Donec et mollis dolor. Praesent et diam eget
    libero egestas mattis sit amet vitae augue. Nam tincidunt congue enim, ut
    porta lorem lacinia consectetur. Donec ut libero sed arcu vehicula ultricies
    a non tortor. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.
    Donec id elit non mi porta gravida at eget metus.
  </p>
));

export default function ScrollProgressDemoPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-16 py-24">
       {/* The ScrollProgress component is fixed to the viewport, so it will appear at the top */}
      <ScrollProgress className="top-[65px]" />
      
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-4">Scroll Progress Demo</h1>
        <div className="bg-muted/30 p-4 rounded-lg mb-8 border">
            <strong className="text-foreground">
                Note: The scroll progress bar is fixed below the page header. Scroll down to see it in action.
            </strong>
        </div>
        <div className="prose dark:prose-invert">
            {dummyContent}
        </div>
      </div>
    </div>
  );
};
