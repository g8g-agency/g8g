import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// import Footer from "@/components/Footer"; // Lazy loaded
import {
  Zap,
  Rocket,
  TrendingUp,
  ArrowRight,
  Code,
  Lightbulb,
  Sparkles,
  Globe,
  Target,
  Wallet,
  BarChart3,
  Palette,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import FlipCard from "@/components/FlipCard";
import SectionHeader from "@/components/SectionHeader";
// import BrandMarquee from "@/components/BrandMarquee"; // Lazy loaded
import InfinityLogo from "@/components/InfinityLogo";
import React, { Suspense, useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

// Lazy load heavy below-the-fold sections
const ChallengesSection = React.lazy(() => import("@/components/ChallengesSection"));
const WhatWeDoSection = React.lazy(() => import("@/components/WhatWeDoSection"));
const WhyChooseUsSection = React.lazy(() => import("@/components/WhyChooseUsSection"));
const CaseStudiesSection = React.lazy(() => import("@/components/CaseStudiesSection"));
const GetInTouchSection = React.lazy(() => import("@/components/GetInTouchSection"));
const BrandMarquee = React.lazy(() => import("@/components/BrandMarquee"));
const Footer = React.lazy(() => import("@/components/Footer"));

const LoadingFallback = () => <div className="min-h-[50vh] flex items-center justify-center text-muted-foreground">Loading...</div>;

const Index = () => {
  const isMobile = useIsMobile();
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    // Only show video if not mobile and after a small delay to prioritize LCP
    if (!isMobile) {
      setShowVideo(true);
    }
  }, [isMobile]);

  return (
    <div className="min-h-screen flex flex-col">


      {/* Hero Section */}
      {!isMobile && (
        <section className="relative z-0 min-h-[100dvh] bg-black flex flex-col">
          {/* Background Glow */}
          <div className="absolute inset-0 radial-glow opacity-30 pointer-events-none" />

          <div className="container-custom mx-auto sticky top-0 z-0 min-h-screen">

            {/* Screen 1: Title & Buttons */}
            <div className="h-full flex flex-col justify-center items-center text-center pt-4 pb-12 md:pt-10 md:pb-20">
              <motion.div
                initial={isMobile ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative -mb-16 md:-mb-32"
              >
                <InfinityLogo className="w-auto h-56 md:h-[26rem] relative z-10" />
              </motion.div>

              <motion.h1
                initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-sm md:text-base tracking-[0.3em] text-[#FF5F15] mb-4 uppercase font-bold"
              >
                SaaS Product Strategy & MVP Development
              </motion.h1>

              <motion.h2
                initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-medium mb-8 leading-tight text-white relative z-20"
              >
                Turning <span className="text-white">Great Ideas</span>
                <br />
                Into <span className="text-white">Great Products</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 relative z-20"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    asChild
                    className="h-14 md:h-16 px-8 md:px-10 bg-accent hover:bg-accent/90 text-white hover:text-white text-base md:text-lg font-bold rounded-full transition-colors"
                  >
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    asChild
                    className="h-14 md:h-16 px-8 md:px-10 border border-white/20 bg-transparent text-white text-base md:text-lg font-medium rounded-full backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-black hover:border-white hover:shadow-lg"
                  >
                    <Link to="/services">Our Services</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Screen 2: Split Video & Text */}
          <div className="min-h-screen flex flex-col lg:flex-row w-full relative bg-black z-20 rounded-t-[3rem] border-t border-white/20 shadow-2xl shadow-black">
            {/* Left Column - Video (Sticky) */}
            <div className="hidden lg:flex w-1/2 h-screen sticky top-0 items-center justify-start py-10 pr-10 pl-0 border-r border-white/10 bg-black">
              <div className="w-full aspect-[3/2] rounded-[1.5rem] overflow-hidden border border-white/10 shadow-2xl relative bg-black/50">
                {showVideo && (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-contain"
                  >
                    <source src="/videos/homepage-video-new.mp4" type="video/mp4" />
                  </video>
                )}
              </div>
            </div>

            {/* Right Column - Mission Text (Scrollable) */}
            <div className="w-full lg:w-1/2 flex flex-col justify-start p-6 md:p-8 lg:p-10 text-left pt-20 pb-20">
              <h2 className="text-3xl lg:text-5xl font-medium text-white mb-12 leading-tight">
                End-to-End Product Design & Engineering Services
              </h2>

              <div className="space-y-16">
                {/* Competitive Edge */}
                <div>
                  <h3 className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-widest">
                    Our Competitive Edge
                  </h3>
                  <div className="grid grid-cols-2">
                    <div className="flex flex-col items-center justify-center p-8 border-r border-b border-white/10">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">30%</span>
                      <span className="text-sm text-zinc-500 text-center">Faster turnaround</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-8 border-b border-white/10">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">20-40%</span>
                      <span className="text-sm text-zinc-500 text-center">Lower pricing</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-8 border-r border-white/10">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">90%+</span>
                      <span className="text-sm text-zinc-500 text-center">On-time delivery</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-8">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">6</span>
                      <span className="text-sm text-zinc-500 text-center">Global Markets</span>
                    </div>
                  </div>
                </div>

                {/* Client Success */}
                <div>
                  <h3 className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-widest">
                    Client Success
                  </h3>
                  <div className="grid grid-cols-2">
                    <div className="flex flex-col items-center justify-center p-8 border-r border-b border-white/10">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">$85k+</span>
                      <span className="text-sm text-zinc-500 text-center">Avg. project value</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-8 border-b border-white/10">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">10-20</span>
                      <span className="text-sm text-zinc-500 text-center">Screens per app</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-8 border-r border-white/10">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">3-48w</span>
                      <span className="text-sm text-zinc-500 text-center">Project timeline</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-8">
                      <span className="text-4xl md:text-5xl font-medium text-white mb-2">4.9/5</span>
                      <span className="text-sm text-zinc-500 text-center">Client satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Screen 3: "What We Deliver" (Joined) */}
          <div className="flex flex-col lg:flex-row bg-black relative z-20">
            {/* Content removed as per request */}
          </div>

        </section>
      )}





      <div className="relative z-10 bg-background">
        <Suspense fallback={<LoadingFallback />}>
          {/* ChallengesSection */}
          <ChallengesSection />

          {/* What We Do Section */}
          <WhatWeDoSection />
        </Suspense>

        {/* Spacer */}
        <div className="h-24 md:h-32 bg-background" />

        <Suspense fallback={<div className="h-24" />}>
          {/* Brand Marquee */}
          <BrandMarquee />
        </Suspense>

        <Suspense fallback={<LoadingFallback />}>
          {/* Why Choose Us Section */}
          <WhyChooseUsSection />

          {/* Case Studies Section */}
          <CaseStudiesSection />
        </Suspense>



        {/* Spacer */}
        <div className="h-24 md:h-32" />

        <Suspense fallback={<LoadingFallback />}>
          {/* CTA Section */}
          <GetInTouchSection />
        </Suspense>

        <Suspense fallback={<div className="h-10" />}>
          <Footer />
        </Suspense>
      </div>
    </div >
  );
};

export default Index;
