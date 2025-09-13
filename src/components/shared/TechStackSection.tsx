"use client";

import React, { useState, useEffect } from "react";
import { allIcons, type TechIcon } from "./TechIcons";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "../ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../theme-provider";

const IconCard = React.memo(function IconCard({ name, icon: IconProp, color }: TechIcon) {
  const { theme } = useTheme();
  const Icon = IconProp as React.ElementType | undefined;

  if (!Icon || (typeof Icon !== 'function' && typeof Icon !== 'object')) {
    return null;
  }

  const finalColor = color === '#000000' && theme === 'dark' ? '#FFFFFF' : color;

  return (
     <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <Card 
        key={name} 
        className={cn(
          "group relative flex flex-col items-center justify-center p-4 h-32 transition-all duration-300 ease-in-out",
          "bg-card hover:bg-card/90 border-border/50 hover:border-primary",
          "dark:hover:bg-neutral-800/20 dark:hover:shadow-2xl dark:hover:shadow-primary/20"
        )}
      >
        <CardContent className="flex flex-col items-center justify-center gap-3 p-0">
          <div className="relative h-10 w-10">
              <div 
                className="absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300 bg-primary"
              ></div>
              <div 
                className="relative h-10 w-10 flex items-center justify-center text-4xl"
                style={{ color: finalColor }}
              >
                <Icon />
              </div>
          </div>
          <span className="text-sm font-medium text-center text-gray-700 dark:text-gray-300">
            {name}
          </span>
        </CardContent>
      </Card>
    </motion.div>
  );
});

function IconGrid({ items }: { items: TechIcon[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      <AnimatePresence>
        {items.map((item) => (
          <IconCard key={item.name} {...item} />
        ))}
      </AnimatePresence>
    </div>
  );
}

type Category = 'Frontend' | 'Backend' | 'AI/ML' | 'Cloud & DevOps';

const TABS: {name: Category, categories: TechIcon['category'][]}[] = [
    { name: 'Frontend', categories: ['frontend', 'mobile']},
    { name: 'Backend', categories: ['backend', 'databases']},
    { name: 'AI/ML', categories: ['ai', 'blockchain']},
    { name: 'Cloud & DevOps', categories: ['cloud']},
]

interface TechStackTabsProps {
  includeSections?: TechIcon['category'][];
}

function TechStackTabs({ includeSections }: TechStackTabsProps) {
  let tabsToShow = TABS;
  if (includeSections) {
    tabsToShow = TABS.filter(tab => tab.categories.some(cat => includeSections.includes(cat)));
  }
  
  let iconsToShow = allIcons;
  if(includeSections) {
    iconsToShow = allIcons.filter(icon => includeSections.includes(icon.category));
  }

  const [activeTab, setActiveTab] = useState<Category>(tabsToShow[0]?.name || TABS[0].name);
  
  useEffect(() => {
    if (tabsToShow.length > 0 && !tabsToShow.some(tab => tab.name === activeTab)) {
      setActiveTab(tabsToShow[0].name);
    }
  }, [tabsToShow, activeTab]);

  const getFilteredIcons = () => {
    const activeTabData = tabsToShow.find(tab => tab.name === activeTab);
    if (!activeTabData) return includeSections ? iconsToShow : [];
    return iconsToShow.filter(icon => activeTabData.categories.includes(icon.category));
  };
  
  return (
    <div className="w-full">
      <div className="flex justify-center mb-8">
        <div className="relative flex flex-wrap justify-center items-center gap-2 rounded-full bg-muted p-1.5">
          {tabsToShow.map(tab => (
              <button 
                key={tab.name} 
                onClick={() => setActiveTab(tab.name)}
                className={cn(
                    "relative w-full sm:w-auto text-sm sm:text-base px-4 py-2 rounded-full transition-colors",
                    activeTab === tab.name ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
                style={{
                    WebkitTapHighlightColor: "transparent",
                }}
              >
                {activeTab === tab.name && (
                    <motion.span
                        layoutId="bubble"
                        className="absolute inset-0 z-0 rounded-full bg-primary"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                )}
                <span className="relative z-10">{tab.name === 'AI/ML' ? 'AI/ML & Blockchain' : tab.name}</span>
              </button>
          ))}
        </div>
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <IconGrid items={getFilteredIcons()} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function TechStackSection({ includeSections }: TechStackTabsProps) {
    return (
      <section className="py-12 px-6 bg-muted/30 transition-colors duration-300">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Our Tech Stack
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">We leverage a modern, robust, and scalable technology stack to build cutting-edge solutions that drive business growth.</p>
          </div>
          <TechStackTabs includeSections={includeSections} />
        </div>
      </section>
    );
}

export default TechStackSection;
