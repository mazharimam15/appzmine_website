
"use client";

import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { LenisProvider } from './lenis-provider';
import { ScrollToTop } from './scroll-to-top';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <InnerClientLayout>{children}</InnerClientLayout>
    </ThemeProvider>
  );
}

function InnerClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <div className="relative flex flex-col min-h-screen">
        <Header />
        <ScrollToTop />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
      <Toaster />
    </LenisProvider>
  )
}
