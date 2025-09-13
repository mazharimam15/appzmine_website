
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Building, AppWindow, UserCheck, Bot, Wand2, Layers, Share2, GitBranch, Cpu, LineChart, RefreshCw, HelpCircle, BrainCircuit, Database, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

const Icons = { Lightbulb, Building, AppWindow, UserCheck, Bot, Wand2, Layers, Share2, GitBranch, Cpu, LineChart, RefreshCw, HelpCircle, BrainCircuit, Database } as const;

type IconName = keyof typeof Icons;

interface ServiceData {
    id: string;
    name: string;
    icon: IconName;
    statusIcon: React.ReactNode;
    leftDescription: string;
    rightTitle: string;
    rightDescription: string;
}

const defaultServicesData: ServiceData[] = [
    {
        id: 'consulting',
        name: 'AI Consulting',
        icon: 'Lightbulb',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Strategic guidance to navigate AI adoption, identify opportunities, and build a roadmap for integrating AI into your business.",
        rightTitle: 'Strategic AI Roadmap',
        rightDescription: 'Partner with our experts to align AI initiatives with your core business objectives, ensuring maximum ROI and a clear path to innovation.'
    },
    {
        id: 'enterprise',
        name: 'AI Enterprise Development',
        icon: 'Building',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Custom-built AI solutions for large organizations, focusing on integration and workflow optimization.",
        rightTitle: 'Enterprise-Grade AI',
        rightDescription: 'Engineer mission-critical AI systems that integrate seamlessly with your existing infrastructure to drive efficiency and growth.'
    },
    {
        id: 'app-development',
        name: 'AI App Development',
        icon: 'AppWindow',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Develop intelligent, user-centric mobile and web applications powered by the latest AI technologies for a smarter user experience.",
        rightTitle: 'Intelligent Application Experiences',
        rightDescription: 'From generative content to smart recommendations, we embed AI directly into your applications to delight and engage users.'
    },
    {
        id: 'assistants',
        name: 'AI Assistants',
        icon: 'UserCheck',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Create bespoke AI assistants and agents that can perform complex tasks, automate workflows, and act as intelligent partners for your team.",
        rightTitle: 'Custom AI Agents',
        rightDescription: 'Deploy sophisticated AI assistants that understand context, make decisions, and interact with software to boost productivity.'
    },
    {
        id: 'chatbots',
        name: 'AI Chatbots',
        icon: 'Bot',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Build intelligent, responsive chatbots that enhance customer engagement, automate support, and drive sales 24/7.",
        rightTitle: 'Enhanced Customer Interaction',
        rightDescription: 'Create seamless, human-like conversations that resolve queries instantly and learn from interactions to improve over time.'
    },
    {
        id: 'design',
        name: 'AI Design',
        icon: 'Wand2',
        statusIcon: <RefreshCw className="w-5 h-5 text-blue-400 animate-spin" style={{ animationDuration: '3s' }} />,
        leftDescription: "Leverage generative AI to create stunning visuals, UI mockups, and creative assets, accelerating your design workflow.",
        rightTitle: 'Accelerated Creative Process',
        rightDescription: 'Go from concept to high-fidelity designs in a fraction of the time, enabling rapid prototyping and iteration.'
    },
    {
        id: 'ai-as-a-service',
        name: 'AI-as-a-Service',
        icon: 'Layers',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Integrate powerful AI capabilities into your products through robust APIs, without needing deep in-house AI expertise.",
        rightTitle: 'Scalable AI Integration',
        rightDescription: 'Access cutting-edge models for NLP, computer vision, and more through a managed, scalable, and cost-effective service model.'
    },
    {
        id: 'multimodal',
        name: 'Multimodal AI',
        icon: 'Share2',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Develop sophisticated AI that understands and processes information from multiple sources like text, images, and audio.",
        rightTitle: 'Beyond Text and Pixels',
        rightDescription: 'Build next-generation applications that can see, hear, and read, enabling a more comprehensive and contextual understanding of the world.'
    },
    {
        id: 'reinforcement-learning',
        name: 'Reinforcement Learning Models',
        icon: 'GitBranch',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Create models that learn optimal behaviors through trial and error, perfect for dynamic environments like gaming or robotics.",
        rightTitle: 'Self-Learning Systems',
        rightDescription: 'Develop intelligent agents that master complex tasks by interacting with their environment to maximize rewards and achieve goals.'
    },
    {
        id: 'automation',
        name: 'Automation Solutions',
        icon: 'Cpu',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Implement AI-driven automation to streamline repetitive tasks, reduce operational costs, and boost efficiency.",
        rightTitle: 'Intelligent Process Automation',
        rightDescription: 'Boost efficiency across teams with smart automation. Build intelligent workflows that automate multi-step processes across tools and platforms.'
    },
    {
        id: 'analytics',
        name: 'Prediction Analytics',
        icon: 'LineChart',
        statusIcon: <Check className="w-5 h-5 text-green-400" />,
        leftDescription: "Unlock actionable insights with predictive analytics, leveraging AI to forecast trends and enable data-driven decisions.",
        rightTitle: 'Data-Driven Forecasting',
        rightDescription: "Anticipate market shifts, customer behavior, and operational needs with high-accuracy predictive models."
    },
];

const OpenAIIcon = () => (
    <svg width="20" height="20" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M35.2431 16.7018C34.3431 15.8018 33.1431 15.3018 31.9431 15.3018C31.0431 15.3018 30.2431 15.5018 29.4431 16.0018C28.2431 14.8018 26.7431 13.9018 25.0431 13.4018C25.4431 12.6018 25.6431 11.8018 25.6431 10.9018C25.6431 8.50183 23.8431 6.60183 21.5431 6.60183C20.6431 6.60183 19.7431 6.90183 19.0431 7.40183C18.2431 6.20183 17.0431 5.30183 15.5431 5.30183C13.2431 5.30183 11.4431 7.20183 11.4431 9.60183C11.4431 10.4018 11.6431 11.2018 12.0431 11.8018C10.5431 12.3018 9.24315 13.3018 8.34315 14.6018C7.64315 14.2018 6.84315 13.9018 5.94315 13.9018C3.54315 13.9018 1.64315 15.8018 1.64315 18.2018C1.64315 19.3018 2.14315 20.4018 2.84315 21.2018C2.84315 21.3018 2.94315 21.3018 2.94315 21.4018L13.8431 27.0018C14.4431 27.3018 15.1431 27.5018 15.8431 27.5018H24.8431C25.3431 27.5018 25.7431 27.4018 26.2431 27.1018L37.1431 21.5018C37.2431 21.4018 37.2431 21.4018 37.3431 21.3018C38.6431 20.2018 39.4431 18.5018 39.4431 16.7018C38.4431 16.9018 37.3431 17.1018 36.3431 16.8018C35.8431 17.0018 35.5431 16.9018 35.2431 16.7018ZM24.8431 25.5018H15.8431C15.5431 25.5018 15.1431 25.4018 14.8431 25.3018L6.64315 20.8018C6.94315 20.8018 7.24315 20.6018 7.44315 20.4018L18.3431 14.8018C18.9431 14.5018 19.6431 14.3018 20.3431 14.3018H20.5431C20.9431 14.3018 21.3431 14.4018 21.6431 14.6018L32.5431 20.2018C32.7431 20.3018 32.9431 20.4018 33.2431 20.5018L26.5431 24.9018C26.0431 25.3018 25.4431 25.5018 24.8431 25.5018Z" fill="#AEAEAE"></path><path d="M21.5432 8.60183C22.6432 8.60183 23.5432 9.50183 23.5432 10.6018C23.5432 11.2018 23.2432 11.7018 22.8432 12.1018L18.4432 14.7018C18.1432 14.8018 17.8432 14.8018 17.5432 14.7018L13.1432 12.1018C12.7432 11.7018 12.5432 11.2018 12.5432 10.6018C12.5432 9.50183 13.4432 8.60183 14.5432 8.60183C15.4432 8.60183 16.1432 9.10183 16.5432 9.80183L17.8432 12.1018L19.1432 9.80183C19.5432 9.10183 20.3432 8.60183 21.5432 8.60183ZM18.0432 23.9018L13.6432 26.5018L13.5432 26.5018L3.64316 20.9018C3.84316 20.8018 4.04316 20.7018 4.24316 20.6018L15.1432 15.0018C15.4432 14.9018 15.7432 14.9018 15.9432 15.0018L20.4432 17.6018L18.0432 23.9018ZM28.5432 12.2018L24.1432 14.8018L23.9432 14.9018C23.6432 15.0018 23.3432 15.0018 23.0432 14.9018L17.5432 12.0018L19.9432 8.00183C19.3432 7.50183 18.5432 7.30183 17.6432 7.30183C15.9432 7.30183 14.5432 8.60183 14.5432 10.3018C14.5432 10.7018 14.6432 11.1018 14.8432 11.5018L10.4432 14.1018C9.54316 13.2018 8.24316 12.7018 6.94316 12.7018C5.24316 12.7018 3.84316 14.0018 3.84316 15.7018C3.84316 16.5018 4.14316 17.3018 4.64316 17.8018L4.74316 17.9018L15.6432 23.5018C16.2432 23.8018 16.9432 24.0018 17.6432 24.0018H20.4432L22.9432 17.5018L28.3432 14.5018C28.4432 14.5018 28.5432 14.4018 28.5432 14.3018C28.5432-8.69817 28.5432 12.2018 28.5432 12.2018Z" fill="#AEAEAE"></path><path d="M29.5431 18.2018C29.5431 19.3018 28.6431 20.2018 27.5431 20.2018C26.4431 20.2018 25.5431 19.3018 25.5431 18.2018C25.5431 17.1018 26.4431 16.2018 27.5431 16.2018C28.6431 16.2018 29.5431 17.1018 29.5431 18.2018Z" fill="#AEAEAE"></path>
    </svg>
);

interface AiServicesSectionProps {
    services?: ServiceData[];
    initialServiceId?: string;
}

export function AiServicesSection({ services = defaultServicesData, initialServiceId }: AiServicesSectionProps) {
    const [activeServiceId, setActiveServiceId] = useState(initialServiceId || services[0].id);
    const activeService = services.find(s => s.id === activeServiceId) || services[0];
    const ActiveIcon = Icons[activeService.icon] || HelpCircle;

    return (
        <section className="py-20 lg:py-24 bg-background">
            <style jsx>{`
                @property --gradient-angle {
                  syntax: '<angle>';
                  initial-value: 0deg;
                  inherits: false;
                }
                .glass-pane {
                    background: rgba(255, 255, 255, 0.85);
                    border: 1px solid rgba(0, 0, 0, 0.08);
                }
                :global(.dark) .glass-pane {
                    background: rgba(28, 28, 28, 0.85);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
                .icon-glow-border {
                    position: relative;
                }
                .icon-glow-border::before {
                    content: '';
                    position: absolute;
                    inset: -1px;
                    border-radius: 9999px;
                    background: conic-gradient(from var(--gradient-angle), #4CFA9D, #A565FF, #4CFA9D);
                    animation: rotate 4s linear infinite;
                    z-index: -1;
                }

                @keyframes rotate {
                    0% { --gradient-angle: 0deg; }
                    100% { --gradient-angle: 360deg; }
                }
                .float {
                    animation: float 6s ease-in-out infinite;
                }
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;  /* IE and Edge */
                    scrollbar-width: none;  /* Firefox */
                }
            `}</style>
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                 <div className="text-center mb-12">
                    <h2 className="mb-4 text-foreground">Our AI Services</h2>
                    <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
                        Build scalable, secure, and robust AI solutions tailored for large-scale enterprise operations and complex workflows.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
                    {/* Left Panel */}
                    <div className="lg:col-span-2 glass-pane rounded-2xl p-6 lg:p-8 flex flex-col">
                        <ScrollArea className="h-64 md:h-72 lg:h-[380px] pr-4 -mr-4 hide-scrollbar">
                            <div className="space-y-4 h-full">
                                {services.map((service, index) => {
                                    const ServiceIcon = Icons[service.icon] || HelpCircle;
                                    return (
                                        <motion.button
                                            key={service.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
                                            onClick={() => setActiveServiceId(service.id)}
                                            className={cn(
                                                "w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200",
                                                activeServiceId === service.id
                                                    ? 'bg-white/80 border-neutral-200 dark:bg-white/10 dark:border-white/20'
                                                    : 'bg-white/60 border-neutral-200 dark:bg-white/5 dark:border-white/10 opacity-90 hover:opacity-100'
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <ServiceIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                                <span className="text-sm text-gray-800 dark:text-gray-200 text-left">{service.name}</span>
                                            </div>
                                            {service.statusIcon}
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </ScrollArea>
                    </div>

                    {/* Right Panel */}
                    <div className="lg:col-span-3 rounded-2xl">
                        <div className="glass-pane rounded-2xl p-6 lg:p-8 flex flex-col justify-between h-full min-h-[320px]">
                            <div className="relative flex-grow flex items-center justify-center min-h-[300px]">
                                {/* Central Icon */}
                                <div className="icon-glow-border absolute">
                                  <div className="relative w-24 h-24 rounded-full glass-icon bg-white/80 dark:bg-white/10 flex items-center justify-center border border-neutral-200 dark:border-white/20">
                                      <AnimatePresence mode="wait">
                                          <motion.div
                                            key={activeService.id}
                                            initial={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.5 }}
                                            transition={{ duration: 0.2 }}
                                          >
                                            <ActiveIcon className="w-10 h-10 text-neutral-900 dark:text-white" />
                                          </motion.div>
                                      </AnimatePresence>
                                  </div>
                                </div>
                                
                                {/* Floating Icons */}
                                <div className="hidden lg:block">
                                    <div className="float absolute top-[15%] left-[20%]" style={{ animationDelay: '0s' }}><div className="w-12 h-12 rounded-lg glass-icon bg-white/80 dark:bg-white/5 flex items-center justify-center border border-neutral-200 dark:border-white/10"><BrainCircuit className="w-6 h-6 text-gray-600 dark:text-gray-400" /></div></div>
                                    <div className="float absolute top-[20%] right-[15%]" style={{ animationDelay: '-1s' }}><div className="w-12 h-12 rounded-lg glass-icon bg-white/80 dark:bg-white/5 flex items-center justify-center border border-neutral-200 dark:border-white/10"><OpenAIIcon /></div></div>
                                    <div className="float absolute bottom-[25%] left-[10%]" style={{ animationDelay: '-2s' }}><div className="w-12 h-12 rounded-lg glass-icon bg-white/80 dark:bg-white/5 flex items-center justify-center border border-neutral-200 dark:border-white/10"><Bot className="w-6 h-6 text-gray-600 dark:text-gray-400" /></div></div>
                                    <div className="float absolute bottom-[15%] right-[20%]" style={{ animationDelay: '-3s' }}><div className="w-12 h-12 rounded-lg glass-icon bg-white/80 dark:bg-white/5 flex items-center justify-center border border-neutral-200 dark:border-white/10"><Database className="w-6 h-6 text-gray-600 dark:text-gray-400" /></div></div>
                                    <div className="float absolute top-[55%] left-[5%]" style={{ animationDelay: '-5s' }}><div className="w-12 h-12 rounded-lg glass-icon bg-white/80 dark:bg-white/5 flex items-center justify-center border border-neutral-200 dark:border-white/10"><GitBranch className="w-6 h-6 text-gray-600 dark:text-gray-400" /></div></div>
                                    <div className="float absolute bottom-[5%] right-[45%]" style={{ animationDelay: '-4s' }}><div className="w-12 h-12 rounded-lg glass-icon bg-white/80 dark:bg-white/5 flex items-center justify-center border border-neutral-200 dark:border-white/10"><Share2 className="w-6 h-6 text-gray-600 dark:text-gray-400" /></div></div>
                                </div>
                            </div>

                            <div className="mt-auto text-center lg:text-left overflow-hidden">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                      key={activeService.id}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -10 }}
                                      transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <h3 className="mb-2">{activeService.rightTitle}</h3>
                                        <p className="text-muted-foreground text-sm">{activeService.rightDescription}</p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
