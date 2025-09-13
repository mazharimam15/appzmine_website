
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/components/theme-provider';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface ProcessCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export function ProcessCard({ icon, title, description }: ProcessCardProps) {
    return (
        <>
        <style jsx>{`
            .rotating-icon {
                animation: spin 8s linear infinite;
            }
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `}</style>
            <Card
                className="relative z-10 rounded-2xl p-0 transition-all duration-300 bg-card/80 w-full group"
            >
                <CardContent className="relative flex items-center gap-4 p-4 z-10 bg-card/80 rounded-2xl">
                    <div className="relative z-20 flex-shrink-0 w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary dark:text-golden-gradient">
                        <div className="rotating-icon">{icon}</div>
                    </div>
                    <div className="relative z-20 flex-grow">
                        <h3 className="font-headline text-lg font-semibold mb-1">{title}</h3>
                        <p className="text-muted-foreground text-sm">{description}</p>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
