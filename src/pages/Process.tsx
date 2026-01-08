import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const ProcessSection = React.lazy(() => import("../components/ProcessSection"));
const ToolboxSection = React.lazy(() => import("../components/ToolboxSection"));
const DetailedProcessSteps = React.lazy(() => import("../components/DetailedProcessSteps"));
const FAQSection = React.lazy(() => import("../components/FAQSection"));



const Process = () => {

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-[#FF5F15] selection:text-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section - Chaos to Clarity */}
        {/* Hero Section - Chaos to Clarity */}
        <section className="relative h-[70vh] min-h-[600px] flex items-center bg-black overflow-hidden pt-20">
          {/* Background Image - Absolute & Cover */}
          <div className="absolute inset-0 z-0 select-none pointer-events-none">
            <img
              src="/assets/chaos_to_clarity_abstract.png"
              alt="Chaos to Clarity Abstract"
              className="w-full h-full object-cover opacity-80"
              width="1920"
              height="1080"
              // @ts-ignore
              fetchpriority="high"
              decoding="async"
            />
            {/* Gradients to merge image with black background seamlessly */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>

          <div className="container-custom mx-auto relative z-10 px-6 md:px-12">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-white drop-shadow-2xl">
                  From <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5F15] to-orange-400 blur-[1px] opacity-80">Chaos</span>
                  <br />
                  to <span className="text-[#FF5F15]">Clarity.</span>
                </h1>
                <p className="text-lg md:text-xl text-zinc-300 leading-relaxed font-light mb-8 max-w-xl drop-shadow-md">
                  A proven path to MVP launch. We take your complex ideas and engineer them into scalable, market-ready products.
                </p>

                {/* Smaller, more internal-page appropriate button */}
                <div className="flex gap-4">
                  <Button
                    asChild
                    className="bg-[#FF5F15] hover:bg-[#FF5F15]/90 text-white rounded-full px-8 py-6 text-base font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(255,95,21,0.3)] hover:shadow-[0_0_30px_rgba(255,95,21,0.5)]"
                  >
                    <Link to="/contact">
                      Start Your Project
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Competitive Edge - High Contrast Grid */}
        <section className="py-20 border-t border-white/10 bg-black">
          <div className="container-custom mx-auto px-6 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 border-l border-t border-white/10">
              {[
                { label: "Faster Turnaround", value: "30%" },
                { label: "Lower Pricing", value: "40%" },
                { label: "On-Time Delivery", value: "99%" },
                { label: "Client Satisfaction", value: "5.0" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="p-8 md:p-16 border-r border-b border-white/10 bg-black hover:bg-white/5 transition-colors group"
                >
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#FF5F15] mb-4 group-hover:text-white transition-colors">{stat.label}</span>
                  <span className="block text-4xl md:text-6xl font-medium text-white">{stat.value}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <React.Suspense fallback={<div className="h-96 flex items-center justify-center">Loading Process...</div>}>
          {/* Scroll-Based Process Animation */}
          <ProcessSection />

          {/* Highlight: Detailed 5-Step Breakdown */}
          <DetailedProcessSteps />

          {/* Toolbox Section (Bento Grid) */}
          <ToolboxSection />

          {/* FAQ Section */}
          <FAQSection />
        </React.Suspense>

        {/* Enhanced CTA */}
        {/* Massive High-Impact CTA */}
        <section className="relative py-40 overflow-hidden bg-gradient-to-br from-[#FF5F15] via-[#FF4500] to-[#E03E00]">

          {/* Topographical Lines Overlay */}
          <div className="absolute inset-0 mix-blend-overlay opacity-40 pointer-events-none select-none">
            <img src="/assets/topographical_lines_overlay.png" alt="" className="w-full h-full object-cover" loading="lazy" />
          </div>

          {/* Liquid Mesh Glow Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-white/10 to-transparent opacity-50 blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="container-custom mx-auto relative z-10 text-center px-6"
          >
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-12 tracking-tight drop-shadow-xl leading-none">
              Ready to start <br /> Step 1?
            </h2>

            <Button
              asChild
              className="bg-white text-[#FF5F15] hover:bg-zinc-100 rounded-full px-12 py-10 md:px-16 md:py-12 text-xl md:text-3xl font-bold tracking-wide shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition-all duration-300"
            >
              <Link to="/contact">
                Book a Discovery Call
              </Link>
            </Button>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Process;