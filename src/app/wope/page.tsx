
"use client";

import { WopeHeader } from "@/components/wope/header";
import { WopeHero } from "@/components/wope/hero";
import { WopeServices } from "@/components/wope/services";
import { WopeWork } from "@/components/wope/work";
import { LenisProvider } from "@/components/layout/lenis-provider";
import { useEffect } from "react";

export default function WopePage() {
    useEffect(() => {
        document.body.classList.add('wope-page');
        document.documentElement.classList.add('dark');

        return () => {
            document.body.classList.remove('wope-page');
            // Optionally remove dark class if other pages shouldn't be dark by default
            // document.documentElement.classList.remove('dark');
        }
    }, [])

  return (
    <LenisProvider>
        <div className="bg-[hsl(var(--wope-background))] text-[hsl(var(--wope-foreground))]">
            <WopeHeader />
            <main>
                <WopeHero />
                <WopeServices />
                <WopeWork />
            </main>
        </div>
    </LenisProvider>
  );
}
