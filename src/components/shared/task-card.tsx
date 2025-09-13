
"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  image: {
    src: string;
    alt: string;
    hint: string;
  };
  mainTask: string;
  subTask: string;
  description: string;
  taskNumber: number;
  className?: string;
}

export function TaskCard({
  image,
  mainTask,
  subTask,
  description,
  taskNumber,
  className,
}: TaskCardProps) {
  return (
    <>
      <style jsx>{`
        @keyframes ripple {
          0% {
            transform: scale(0.95);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.05);
            opacity: 1;
          }
          100% {
            transform: scale(0.95);
            opacity: 0.7;
          }
        }
        .animate-ripple-1 { animation: ripple 6s ease-in-out infinite; }
        .animate-ripple-2 { animation: ripple 6s ease-in-out infinite 0.5s; }
        .animate-ripple-3 { animation: ripple 6s ease-in-out infinite 1s; }
      `}</style>
      <div className={cn("w-full max-w-[360px] rounded-2xl shadow-2xl font-body", className)}>
        {/* Top themed section */}
        <div className="relative bg-[#4a2e5d] text-primary-foreground p-6 pt-8 text-center h-[320px] rounded-t-2xl">
          {/* Concentric circles */}
          <div className="absolute inset-x-0 top-0 h-[250px] flex items-center justify-center">
              <div className="absolute w-[300px] h-[300px] rounded-full bg-[#5f3a7a]/30 animate-ripple-1" />
              <div className="absolute w-[260px] h-[260px] rounded-full bg-[#5f3a7a]/40 animate-ripple-2" />
              <div className="absolute w-[220px] h-[220px] rounded-full bg-[#5f3a7a]/50 animate-ripple-3" />
          </div>

          <div className="relative z-10">
            {/* Image */}
            <div className="relative w-[200px] h-[200px] mx-auto">
              <Image
                src={image.src}
                alt={image.alt}
                width={200}
                height={200}
                className="rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-lg"
                data-ai-hint={image.hint}
              />
            </div>

            <div className="mt-4">
              <p className="text-sm uppercase tracking-widest font-semibold opacity-80">{mainTask}</p>
              <h3 className="text-xl font-bold mt-1 text-white">{subTask}</h3>
            </div>
          </div>
        </div>

        {/* Bottom white section */}
        <div className="relative bg-background p-6 text-center h-[180px] rounded-b-2xl">
          {/* Numbered circle */}
          <div className="absolute left-1/2 -top-6 transform -translate-x-1/2 w-12 h-12 bg-background rounded-full flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center">
                  <span className="text-muted-foreground font-bold">{String(taskNumber).padStart(2, '0')}</span>
              </div>
          </div>

          <div className="pt-8">
              <p className="text-muted-foreground leading-relaxed text-sm">
                  {description}
              </p>
          </div>
        </div>
      </div>
    </>
  );
}
