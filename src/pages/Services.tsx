import React, { useRef, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, useScroll, useTransform } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FlipCard from "@/components/FlipCard";
import ProductDesignStickyScroll from "@/components/ProductDesignStickyScroll";

// MVP Section Imports
import HeroSection from "@/components/mvp/HeroSection";
import SolutionsGrid from "@/components/mvp/SolutionsGrid";
import MetricsSection from "@/components/mvp/MetricsSection";
import Differentiators from "@/components/mvp/Differentiators";
import SuccessStories from "@/components/mvp/SuccessStories";
import CTASection from "@/components/mvp/CTASection";
import MvpStatsCard from "@/components/mvp/MvpStatsCard";
import MvpDeliverablesSection from "@/components/mvp/MvpDeliverablesSection";
import MvpTechStackSection from "@/components/mvp/MvpTechStackSection";
import MvpFAQSection from "@/components/mvp/MvpFAQSection";
import MvpProblemSection from "@/components/mvp/MvpProblemSection";
import MvpSolutionSection from "@/components/mvp/MvpSolutionSection";
import MvpWhyChooseUs from "@/components/mvp/MvpWhyChooseUs";


const problems = [
  {
    title: "Building Products Nobody Wants",
    pain: "Building on assumptions wastes budget on features users don't need.",
    impact: "42% of startups fail due to no market need. Don't build beautiful but unusable products.",
    solution: "We validate your idea through in-depth user research, data-driven personas, and prototype testing to ensure market fit before development.",
    gradient: "from-red-500/10 via-orange-500/5 to-transparent",
  },
  {
    title: "Disconnect Between Design & Development",
    pain: "Siloed teams lead to broken user experiences and doubled timelines.",
    impact: "Products launch with bugs and poor performance, causing budget overruns.",
    solution: "Unified design and dev teams working in parallel from day one to deliver pixel-perfect products 40% faster.",
    gradient: "from-yellow-500/10 via-amber-500/5 to-transparent",
  },
  {
    title: "The MVP Trap",
    pain: "Struggling to balance viable and minimal leads to embarrassing launches.",
    impact: "Poor scoping causes immediate user bounce. 87% of launches fail to gain traction.",
    solution: "We build scalable MVPs with the optimal feature set—balancing speed, quality, and user value.",
    gradient: "from-white/5 via-white/5 to-transparent",
  },
];

const ProblemCard = ({ problem, index }: { problem: typeof problems[0]; index: number }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.6, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -20]);

  return (
    <div
      ref={container}
      style={{
        position: "sticky",
        top: "100px",
        marginBottom: "5vh",
        willChange: "transform",
      }}
    >
      <motion.div
        style={{
          scale,
          opacity,
          rotateX,
          y,
          willChange: "transform, opacity"
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      >
        {/* Card Container */}
        <div
          className="relative w-full rounded-3xl overflow-hidden border border-white/10"
          style={{
            zIndex: 10 + index,
            transform: "translateZ(0)",
          }}
        >
          {/* Solid Opaque Background */}
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: `hsl(var(--card))`,
              zIndex: 0,
            }}
          />

          {/* Gradient Overlay */}
          <div
            className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${problem.gradient} opacity-40`}
            style={{
              zIndex: 1,
            }}
          />

          {/* Additional opacity layer */}
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: `hsl(var(--card) / 0.7)`,
              zIndex: 2,
            }}
          />

          {/* Card Content */}
          <div className="relative p-12 md:p-16 lg:p-20 z-10">
            {/* Title */}
            <div className="mb-8">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-6 tracking-tight text-white">
                {problem.title}
              </h3>
            </div>

            {/* Pain */}
            <div className="mb-8">
              <h4 className="text-xl md:text-2xl font-medium text-white mb-3">The Pain:</h4>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                {problem.pain}
              </p>
            </div>

            {/* Impact */}
            <div className="mb-8">
              <h4 className="text-xl md:text-2xl font-medium text-white mb-3">Client Impact:</h4>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                {problem.impact}
              </p>
            </div>

            {/* Solution */}
            <div>
              <h4 className="text-xl md:text-2xl font-medium text-primary mb-3">Our Solution:</h4>
              <p className="text-base md:text-lg text-white leading-relaxed font-medium">
                {problem.solution}
              </p>
            </div>

            {/* Problem Number */}
            <div className="absolute top-8 right-8 md:top-12 md:right-12">
              <div className="text-9xl md:text-[12rem] font-medium text-white/5 select-none">
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Services = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("product-strategy");

  useEffect(() => {
    if (location.hash === "#mvp-development") {
      setActiveTab("mvp-development");
    } else {
      setActiveTab("product-strategy");
    }
    window.scrollTo(0, 0);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-foreground font-sans">
      <Navigation />


      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsContent value="product-strategy" className="mt-0">

          {/* Hero Section - Full Page */}
          {/* Hero Section - Full Page */}
          {/* Hero Content moved to ProductDesignStickyScroll */}

          {/* Product Design Section - Full Bleed */}
          <section className="bg-background">
            <div>
              {/* Product Design Section Content */}
              <div className="min-h-[600px] mb-24">

                <div className="space-y-12 pt-0 w-full">
                  {/* Sticky Scroll Section */}
                  <div className="w-full">
                    <ProductDesignStickyScroll />
                  </div>

                </div>
              </div>
            </div>
          </section>
        </TabsContent>

        <TabsContent value="mvp-development" className="mt-0 font-sans relative">
          {/* Sticky Hero Section */}
          <div className="sticky top-0 z-0 h-[100dvh]">
            <HeroSection />
          </div>

          {/* Scrolling Content - Slides over Hero */}
          <div className="relative z-10 bg-background">
            <MvpStatsCard />
            <MvpProblemSection />
            <MvpSolutionSection />
            <MvpWhyChooseUs />
            <SolutionsGrid />
            <MvpDeliverablesSection />
            <MvpTechStackSection />
            <SuccessStories />
            <MvpFAQSection />
            <CTASection />
          </div>
        </TabsContent>

      </Tabs >

      <Footer />
    </div >
  );
};

export default Services;
