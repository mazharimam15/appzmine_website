
"use client"
import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from "react"

type PulseContextType = {
  pulse: number;
  scrollFactor: number;
};

const PulseContext = createContext<PulseContextType>({ pulse: 0, scrollFactor: 1 });

export function PulseProvider({ children }: { children: ReactNode }) {
  const [pulse, setPulse] = useState(0);
  const [scrollFactor, setScrollFactor] = useState(1);
  const animationFrameId = useRef<number>();
  const lastTime = useRef<number>(performance.now());
  const elapsed = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const newFactor = Math.max(0, 1 - scrollY / viewportHeight);
      setScrollFactor(newFactor);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    const animate = (time: number) => {
      const deltaTime = time - lastTime.current;
      lastTime.current = time;

      // Speed multiplier goes from 3 (at top) down to 1.
      const speed = 1 + scrollFactor * 2;
      elapsed.current += deltaTime * 0.001 * speed;
      
      // Base pulse (0 to 1 sine wave)
      const basePulse = (Math.sin(elapsed.current * Math.PI - Math.PI / 2) + 1) / 2
      
      // Dampen the pulse amplitude with the scroll factor
      const finalPulse = basePulse * scrollFactor;
      
      setPulse(finalPulse);
      animationFrameId.current = requestAnimationFrame(animate)
    }
    animationFrameId.current = requestAnimationFrame(animate)

    return () => {
        if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
        }
        window.removeEventListener('scroll', handleScroll);
    }
  }, [scrollFactor]) // Re-running useEffect isn't ideal here, but it's simple. Let's stick with user's improved logic.

  return <PulseContext.Provider value={{pulse, scrollFactor}}>{children}</PulseContext.Provider>
}

export const usePulse = (): PulseContextType => {
    const context = useContext(PulseContext);
    if (!context) {
        throw new Error("usePulse must be used within a PulseProvider");
    }
    return context;
}
