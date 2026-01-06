import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";
import { TheProblem } from "@/components/product-strategy/TheProblem";
import { ProductStrategyCombined } from "@/components/product-strategy/ProductStrategyCombined";
import { ProcessTour } from "@/components/product-strategy/ProcessTour";
import { ProjectShowcase } from "@/components/product-strategy/ProjectShowcase";
import { StrategyFAQ } from "@/components/product-strategy/StrategyFAQ";
import { NextSteps } from "@/components/product-strategy/NextSteps";

const ProductDesignStickyScroll = () => {
    // We need a ref for the ENTIRE component (Hero + Scroll)
    const containerRef = useRef<HTMLDivElement>(null);

    // We also need a specific ref for the "Split View" section to track its sticky behavior context if needed
    const splitSectionRef = useRef<HTMLDivElement>(null);

    // 3D Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div ref={containerRef} className="relative bg-black w-full">

            {/* ==============================================
             HERO SECTION (Full Screen, Left Aligned)
           ============================================== */}
            {/* ==============================================
             HERO SECTION (Full Screen, Left Aligned)
           ============================================== */}
            {/* ==============================================
             HERO SECTION (Forced Responsive Structure)
           ============================================== */}
            <section className="min-h-screen flex items-center bg-black">
                <div className="w-full px-4 sm:px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                        {/* LEFT: TEXT */}
                        <div>
                            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#888888] font-semibold mb-6">
                                Designed for founders, built for growth
                            </p>

                            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-7xl font-sans font-medium leading-tight text-white mb-8">
                                Building Without Strategy<br />
                                Is Just Expensive Guessing
                            </h1>

                            <p className="mt-4 text-base sm:text-lg text-[#888888] max-w-xl leading-relaxed mb-8">
                                Strategic product planning that turns ideas into market-ready solutions — validated, prioritized, and ready to build
                            </p>

                            <div className="mt-6 flex flex-wrap gap-4">
                                <button className="px-6 py-3 rounded-full bg-[#FF5F15] text-white text-sm font-bold uppercase tracking-widest transition-all hover:bg-[#FF5F15]/90 hover:shadow-lg hover:scale-[1.02] flex items-center gap-2">
                                    Let's Talk <MoveRight className="w-4 h-4 ml-1" />
                                </button>
                                <button className="px-6 py-3 rounded-full border border-white/5 bg-[#1C1C1E] text-white text-sm font-bold uppercase tracking-widest transition-all hover:bg-[#2C2C2E] hover:scale-[1.02] flex items-center gap-2">
                                    View Our Cases <MoveRight className="w-4 h-4 ml-1" />
                                </button>
                            </div>
                        </div>

                        {/* RIGHT: IMAGE / 3D COMPONENT */}
                        <div className="flex justify-center lg:justify-end w-full">
                            <div
                                className="relative digital-twin-box flex w-full h-[400px] lg:h-[600px] items-center justify-center lg:justify-end select-none mt-10 lg:mt-0"
                                onMouseMove={handleMouseMove}
                                onMouseLeave={handleMouseLeave}
                            >
                                {/* Floating Glass Card (Main Element) */}
                                <div className="animate-float relative z-10 perspective-1000">
                                    <motion.div
                                        style={{ rotateX, rotateY, rotateZ: 0 }}
                                        className="w-80 h-[420px] rounded-3xl relative preserve-3d transition-transform duration-100 hover:shadow-2xl hover:shadow-cyan-500/20"
                                    >
                                        {/* Glass Material */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl shadow-blue-900/20" />

                                        {/* Inner Glow/Highlight */}
                                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                        {/* Card Content Skeleton */}
                                        <div className="absolute inset-6 flex flex-col gap-4">
                                            {/* Header */}
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                                                    <div className="w-4 h-4 bg-white rounded-full opacity-90" />
                                                </div>
                                                <div className="h-3 w-24 bg-white/20 rounded-full" />
                                            </div>

                                            {/* Body Lines */}
                                            <div className="space-y-3">
                                                <div className="h-2 w-full bg-linear-to-r from-white/10 to-transparent rounded-full" />
                                                <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                                                <div className="h-2 w-5/6 bg-white/10 rounded-full" />
                                            </div>

                                            {/* Abstract Visualization Area */}
                                            <div className="flex-1 rounded-xl bg-black/20 border border-white/5 relative overflow-hidden mt-2 group-hover:border-primary/30 transition-colors">
                                                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent opacity-50" />
                                                {/* Animated Bar Chart mockup */}
                                                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between h-20 gap-2">
                                                    <div className="w-full bg-blue-500/40 rounded-t-sm h-[40%] animate-pulse" />
                                                    <div className="w-full bg-blue-500/60 rounded-t-sm h-[70%] animate-pulse delay-75" />
                                                    <div className="w-full bg-primary/60 rounded-t-sm h-[50%] animate-pulse delay-150" />
                                                    <div className="w-full bg-blue-500/40 rounded-t-sm h-[80%] animate-pulse delay-100" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Floating "Notification" Badge */}
                                        <div className="absolute -right-6 top-10 bg-zinc-900/90 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl shadow-xl animate-[bounce_3s_infinite] flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-xs font-mono text-white/80">System Active</span>
                                        </div>

                                    </motion.div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* ==============================================
             SPLIT VIEW SECTION (Sticky Left, Scroll Right)
           ============================================== */}
            <div ref={splitSectionRef} className="flex flex-col lg:flex-row relative z-20 bg-black">

                <div className="hidden lg:flex w-1/2 h-screen sticky top-0 items-center justify-center border-r border-white/10 bg-black z-20 px-10">
                    <div className="w-full aspect-[3/2] rounded-[1.5rem] overflow-hidden border border-white/10 shadow-2xl relative bg-zinc-900">
                        <video
                            src="/videos/Strategy.mp4"
                            className="w-full h-full object-cover opacity-80"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />


                    </div>
                </div>

                {/* RIGHT COLUMN - SCROLLING CONTENT */}
                <div className="w-full lg:w-1/2 flex flex-col justify-start p-6 md:p-8 lg:p-10 text-left pt-20 pb-20 bg-black relative z-10">
                    <h2 className="text-2xl lg:text-5xl font-medium text-white mb-6 leading-tight">
                        We build MVPs that launch in 10 weeks <br /> and scale to millions.
                    </h2>

                    <div className="space-y-16">
                        {/* Competitive Edge */}
                        <div>
                            <h3 className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-widest">
                                Our Competitive Edge
                            </h3>
                            <div className="grid grid-cols-2">
                                <div className="flex flex-col items-center justify-center p-4 md:p-8 border-r border-b border-white/10">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">30%</span>
                                    <span className="text-sm text-zinc-500 text-center">Faster turnaround</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 md:p-8 border-b border-white/10">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">20-40%</span>
                                    <span className="text-sm text-zinc-500 text-center">Lower pricing</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 md:p-8 border-r border-white/10">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">90%+</span>
                                    <span className="text-sm text-zinc-500 text-center">On-time delivery</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 md:p-8">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">6</span>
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
                                <div className="flex flex-col items-center justify-center p-4 md:p-8 border-r border-b border-white/10">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">$85k+</span>
                                    <span className="text-sm text-zinc-500 text-center">Avg. project value</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 md:p-8 border-b border-white/10">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">10-20</span>
                                    <span className="text-sm text-zinc-500 text-center">Screens per app</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 md:p-8 border-r border-white/10">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">3-48w</span>
                                    <span className="text-sm text-zinc-500 text-center">Project timeline</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 md:p-8">
                                    <span className="text-3xl md:text-5xl font-medium text-white mb-2">4.9/5</span>
                                    <span className="text-sm text-zinc-500 text-center">Client satisfaction</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* ==============================================
             WHITE THEME CONTENT EXPANSION
           ============================================== */}
            <div className="bg-white text-black relative z-30 rounded-t-[3rem] -mt-10 shadow-[0_-50px_100px_rgba(0,0,0,0.5)]">
                <TheProblem />
                <ProductStrategyCombined />
                <ProcessTour />
                <ProjectShowcase />
                <StrategyFAQ />
                <NextSteps />
            </div>

        </div>
    );
};

export default ProductDesignStickyScroll;
