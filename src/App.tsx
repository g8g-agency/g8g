import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ProductDesign from "./pages/ProductDesign";
import Portfolio from "./pages/Portfolio";
import Process from "./pages/Process";
import Contact from "./pages/Contact";

import PaletteDisplay from "./pages/PaletteDisplay";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

import ScrollToTop from "./components/ScrollToTop";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/product-design" element={<ProductDesign />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/palette" element={<PaletteDisplay />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <DeferredScripts />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

function DeferredScripts() {
  const [loadScripts, setLoadScripts] = React.useState(false);

  React.useEffect(() => {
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

export default App;
