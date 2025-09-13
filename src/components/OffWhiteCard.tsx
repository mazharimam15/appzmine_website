"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { motion } from "framer-motion";
import type { ElementType } from "react";

interface OffWhiteCardProps {
  icon?: ElementType;
  title?: string;
  description?: string;
}

export default function OffWhiteCard({ 
  icon: Icon = Briefcase, 
  title = "Business Solutions", 
  description = "Transform your business with cutting-edge digital strategies and AI-powered solutions designed for growth." 
}: OffWhiteCardProps) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative h-full"
    >
      {/* Background Shape */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl bg-primary/10 dark:bg-primary/20" />

      {/* Card */}
      <Card className="relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-lg rounded-2xl overflow-hidden h-full">
        <CardContent className="p-6 flex flex-col h-full">
          {/* Icon */}
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 mb-4 flex-shrink-0">
            <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>

          {/* Content */}
          <div className="flex-grow">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
              {description}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
