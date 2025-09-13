
"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { type ThemeProviderProps } from "next-themes/dist/types"
import { useContext, useEffect, useState } from "react"
import { useTheme as useNextTheme } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}

export const useTheme = () => {
    const context = useNextTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }

    // Return safe values during SSR/hydration to prevent errors
    return {
        ...context,
        theme: mounted ? context.theme : undefined,
        systemTheme: mounted ? context.systemTheme : undefined,
    };
}
