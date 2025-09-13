
"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const processSteps = [
  {
    id: 1,
    title: 'Discovery & Planning',
    content: {
      main: {
        title: 'Discovery & Planning',
        description: "We start by understanding your business requirements, target audience, and project goals. Our team conducts thorough research to create a detailed project roadmap.",
      },
      points: [
        {
          title: 'Vision and Goals Discussion',
          description: 'Initiate discussions to understand your objectives, target audience, and desired outcomes.',
        },
        {
          title: 'Project Roadmap Creation',
          description: 'Collaboratively create a detailed project plan with clear milestones and deadlines.',
        },
        {
          title: 'Scope Definition',
          description: 'Outline the key features, functionalities, and requirements.',
        },
        {
          title: 'Resource Allocation',
          description: 'Allocate team roles, tools, and budgets to ensure effective project management.',
        },
      ],
    },
  },
  {
    id: 2,
    title: 'Design & Architecture',
    content: {
      main: {
        title: 'Design & Architecture',
        description: "Our designers create intuitive user interfaces while our architects plan scalable system architecture that supports your current and future needs.",
      },
      points: [
        {
          title: 'Wireframing',
          description: 'Develop wireframes to outline the structure and layout.',
        },
        {
          title: 'UI/UX Design',
          description: 'Craft the user interface and user experience, focusing on aesthetics and functionality.',
        },
        {
          title: 'Prototype Creation',
          description: 'Create interactive prototypes for user feedback and refinement.',
        },
        {
          title: 'System Architecture',
          description: 'Design a scalable and secure backend and database architecture.',
        },
      ],
    },
  },
  {
    id: 3,
    title: 'Development & Testing',
    content: {
      main: {
        title: 'Development & Testing',
        description: "Using agile methodologies, we develop your application in iterative sprints with continuous testing to ensure quality and functionality at every stage.",
      },
      points: [
        {
          title: 'Frontend Development',
          description: 'Code the client-side interface, ensuring responsiveness and compatibility.',
        },
        {
          title: 'Backend Development',
          description: 'Build the server-side logic, APIs, and database connections.',
        },
        {
          title: 'Agile Sprints',
          description: 'Provide progress reports and milestone deliverables to keep you informed.',
        },
        {
          title: 'Continuous Testing',
          description: 'Conduct ongoing unit, integration, and performance testing to ensure quality.',
        },
      ],
    },
  },
  {
    id: 4,
    title: 'Deployment & Launch',
    content: {
      main: {
        title: 'Deployment & Launch',
        description: 'We handle secure deployment to production environments with comprehensive testing and monitoring to ensure smooth launches.',
      },
      points: [
        {
          title: 'Hosting Selection',
          description: 'Recommend and set up the most suitable cloud services based on your needs.',
        },
        {
          title: 'Final Preparations',
          description: 'Perform final checks and configurations before going live.',
        },
        {
          title: 'Go Live',
          description: 'Deploy the product, ensuring everything is functional and optimised for performance.',
        },
        {
            title: 'Post-Launch Monitoring',
            description: 'Monitor the application closely after launch to address any immediate issues.'
        }
      ],
    },
  },
  {
    id: 5,
    title: 'Support & Maintenance',
    content: {
      main: {
        title: 'Support & Maintenance',
        description: "Post-launch, we provide ongoing support, security updates, and performance optimizations to keep your application running at peak performance.",
      },
      points: [
        {
          title: 'Regular Updates',
          description: 'Implement software and security updates to keep the website current.',
        },
        {
          title: '24/7 Monitoring',
          description: "Continuously monitor the website's performance and security to prevent issues.",
        },
        {
          title: 'Bug Fixes',
          description: 'Address any technical issues or bugs that arise post-launch.',
        },
        {
          title: 'Performance Optimization',
          description: 'Optimise speed and functionality based on user feedback and analytics.',
        },
      ],
    },
  }
];


export function ProcessSection() {
    const [activeTab, setActiveTab] = useState(1);
    const activeContent = processSteps.find(step => step.id === activeTab)?.content;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <p className="text-golden-gradient font-semibold mb-2 text-sm">OUR PROCESS</p>
          <h2 className="text-2xl md:text-4xl">Our Proven Development Methodology</h2>
        </div>

        <ScrollArea className="w-full whitespace-nowrap">
          <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                  {processSteps.map((tab) => (
                  <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                      'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                      activeTab === tab.id
                          ? 'border-primary text-primary dark:text-golden-gradient'
                          : 'border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300 dark:hover:border-gray-600'
                      )}
                  >
                      {`${String(tab.id).padStart(2, '0')}. ${tab.title}`}
                  </button>
                  ))}
              </nav>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>

        <div className="mt-8">
            {activeContent && (
                 <Card className="bg-muted/30 border-none shadow-none">
                    <CardContent className="p-6 md:p-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                            <div className="md:col-span-1">
                                <h3 className="text-primary dark:text-golden-gradient mb-4">{activeContent.main.title}</h3>
                                <p className="text-muted-foreground">{activeContent.main.description}</p>
                            </div>
                            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {activeContent.points.map((point, index) => (
                                    <div key={index}>
                                        <div className="w-12 h-0.5 bg-border mb-3"></div>
                                        <h4>{point.title}</h4>
                                        <p className="text-muted-foreground text-sm">{point.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                 </Card>
            )}
        </div>
      </div>
    </section>
  );
}
