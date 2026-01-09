import React, { useState, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { Loader2 } from "lucide-react";
import ScrollToTop from "./components/ScrollToTop";
import { useIsMobile } from "./hooks/useIsMobile";

const DesktopLayout = React.lazy(() => import("./layouts/DesktopLayout"));
const MobileLayout = React.lazy(() => import("./layouts/MobileLayout"));

import { useSmoothScroll } from "./hooks/useSmoothScroll";

const queryClient = new QueryClient();

const AppContent = () => {
  const isMobile = useIsMobile();
  useSmoothScroll(); // Activate global smooth scroll

  // Strict conditional rendering
  // If isMobile is true, DesktopLayout is NEVER requested
  return (
    <React.Suspense
      fallback={
        <div className="h-screen w-screen flex items-center justify-center bg-background">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      {isMobile ? <MobileLayout /> : <DesktopLayout />}
    </React.Suspense>
  );
};

function DeferredScripts() {
  const [loadScripts, setLoadScripts] = useState(false);

  useEffect(() => {
    // Defer loading until browser is idle or after a delay
    const idleCallback = window.requestIdleCallback ? window.requestIdleCallback : (cb: Function) => setTimeout(cb, 5000);

    const handle = idleCallback(() => {
      setLoadScripts(true);
    });

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
      else clearTimeout(handle);
    };
  }, []);

  if (!loadScripts) return null;

  return (
    <>
      <SpeedInsights />
      <Analytics />
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AppContent />
        <DeferredScripts />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
