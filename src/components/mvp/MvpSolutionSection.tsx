"use client";

import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Zap, ShieldCheck, RefreshCw } from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

const phases = [
    {
        id: "solution-pillars",
        number: "01",
        title: "Our Solution",
        header: "We Build MVPs That Validate Fast",
        tagline: "We build MVPs that validate fast.",
        items: [
            {
                title: "Strategic Focus",
                subtitle: "Value First",
                description: "We don't just build features; we build businesses. Our team works with you to identify the core value proposition and cut the fluff that delays launch.",
                icon: Target
            },
            {
                title: "Speed Without Sacrifice",
                subtitle: "Rapid Development",
                description: "Leveraging modern frameworks and AI-assisted workflows, we deliver weeks of work in days. Get to market before your competitors do.",
                icon: Zap
            },
            {
                title: "Production-Grade Code",
                subtitle: "Scalable Architecture",
                description: "We don't build throwaway prototypes. Your MVP is built on a scalable foundation (Next.js, Supabase, Typescript) ready for your first 100,000 users.",
                icon: ShieldCheck
            },
            {
                title: "Iterate & Improve",
                subtitle: "Data-Driven Growth",
                description: "Launch is just line one. We set up analytics and feedback loops to help you learn from real users and iterate rapidly based on data.",
                icon: RefreshCw
            },
        ],
    },
];

const MvpSolutionSection = () => {
    // Single phase for this section, but keeping structure for consistency
    const activePhase = "solution-pillars";

    return (
        <section className="min-h-screen bg-black relative z-20 rounded-t-[3rem] border-t border-white/20 shadow-2xl py-16 md:py-32 -mt-10">
            <div className="w-full px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">

                    {/* Left Column - Sticky Sidebar */}
                    <div className="lg:w-[25%] lg:pr-12">
                        <div className="sticky top-32 flex flex-col justify-between h-auto lg:h-[calc(100vh-16rem)]">
                            <div className="flex flex-col gap-6">
                                <button
                                    className="text-left section-heading-large text-white mb-0"
                                >
                                    Our Solution
                                </button>
                                <p className="text-zinc-500 text-lg max-w-xs mt-4">
                                    A proven approach to building successful digital products.
                                </p>
                            </div>

                            <div className="mt-12 lg:mt-auto">
                                <Link to="/contact">
                                    <button className="button button-primary button-small flex items-center gap-2">
                                        Start Building
                                        <ArrowRight className="w-4 h-4 ml-1" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Content */}
                    <div className="lg:w-[75%] flex flex-col gap-32">
                        <div id="solution-pillars" className="scroll-mt-32">
                            <div className="mb-8">
                                <h3 className="section-heading text-white">
                                    <TypewriterText text={phases[0].header} />
                                </h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {phases[0].items.map((item, idx) => (
                                    <div key={idx} className="card group flex flex-col h-full">
                                        <h4 className="card-title">
                                            {item.title}
                                        </h4>
                                        <span className="section-label section-label-accent mb-4 block">
                                            {item.subtitle}
                                        </span>
                                        <p className="card-description flex-grow">
                                            {item.description}
                                        </p>
                                        <a href="#" className="card-cta mt-auto">
                                            Learn More <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MvpSolutionSection;
