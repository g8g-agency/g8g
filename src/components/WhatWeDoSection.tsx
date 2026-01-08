"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import TypewriterText from "@/components/TypewriterText";

const phases = [
    {
        id: "phase-1",
        number: "01",
        title: "Strategy & Design",
        header: "Building Without Strategy Is Just Expensive Guessing",
        tagline: "Strategic product planning that turns ideas into market-ready solutions — validated, prioritized, and ready to build.",
        items: [
            {
                title: "Problem Definition",
                subtitle: "Validation First",
                description: "Define the exact problem and identify target users. We analyze why current solutions fail and craft a unique value proposition to ensure market fit.",
                link: "/services",
            },
            {
                title: "User Research",
                subtitle: "Data Over Opinions",
                description: "Conduct user interviews and map workflows. We identify pain points ranked by severity, ensuring we build for real user needs, not assumptions.",
                link: "/services",
            },
            {
                title: "Strategic Roadmap",
                subtitle: "Clear Execution Path",
                description: "Create a phased development timeline with resource allocation. We prioritize features to maximize ROI and minimize technical debt from day one.",
                link: "/services",
            },
            {
                title: "User Flows",
                subtitle: "Journey Mapping",
                description: "Map user movement options, design onboarding flows, and optimize key actions. We ensure every interaction is intuitive and drives users toward conversion.",
                link: "/services",
            },
            {
                title: "Competitor Analysis",
                subtitle: "Market Intelligence",
                description: "Identify competitors, compare features, and analyze pricing strategies. We help you find your unique wedge in a saturated market.",
                link: "/services",
            },
            {
                title: "Success Metrics",
                subtitle: "KPI Definition",
                description: "Define measurable success criteria and design analytics dashboards. We set baseline metrics to track growth and validate product performance.",
                link: "/services",
            },
        ],
    },
    {
        id: "phase-2",
        number: "02",
        title: "Product Development",
        header: "From Concept to Market-Ready MVP",
        tagline: "We engineer Creator Products, Community Platforms, and AI/LLM Tools. From abstract idea to deployed reality.",
        items: [
            {
                title: "Strategic Focus",
                subtitle: "Value First",
                description: "We don't just build features; we build businesses. Our team works with you to identify the core value proposition and cut the fluff that delays launch.",
                link: "/services#mvp-development",
            },
            {
                title: "Speed Without Sacrifice",
                subtitle: "Rapid Development",
                description: "Leveraging modern frameworks and AI-assisted workflows, we deliver weeks of work in days. Get to market before your competitors do.",
                link: "/services#mvp-development",
            },
            {
                title: "Production-Grade Code",
                subtitle: "Scalable Architecture",
                description: "We don't build throwaway prototypes. Your MVP is built on a scalable foundation (Next.js, Supabase, Typescript) ready for your first 100,000 users.",
                link: "/services#mvp-development",
            },
            {
                title: "Iterate & Improve",
                subtitle: "Data-Driven Growth",
                description: "Launch is just line one. We set up analytics and feedback loops to help you learn from real users and iterate rapidly based on data.",
                link: "/services#mvp-development",
            },
        ],
    },
];

const WhatWeDoSection = () => {
    const [activePhase, setActivePhase] = useState("phase-1");

    // Using Intersection Observer to track active section (viewport based)
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActivePhase(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-20% 0px -50% 0px", // Trigger when section is near top/middle
                threshold: 0,
            }
        );

        phases.forEach((phase) => {
            const element = document.getElementById(phase.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToPhase = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="min-h-screen bg-black relative z-20 rounded-t-[3rem] border-t border-white/20 shadow-2xl py-24 md:py-32">
            <div className="w-full px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">

                    {/* Left Column - Sticky Sidebar */}
                    <div className="lg:w-[25%] lg:pr-12">
                        <div className="sticky top-32 flex flex-col justify-between h-[calc(100vh-16rem)]">
                            <div className="flex flex-col gap-6">
                                {phases.map((phase) => (
                                    <button
                                        key={phase.id}
                                        onClick={() => scrollToPhase(phase.id)}
                                        className={`text-left text-2xl md:text-3xl transition-colors duration-300
                      ${activePhase === phase.id ? "text-white font-medium" : "text-zinc-600 font-normal hover:text-zinc-400"}`}
                                    >
                                        {phase.title}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-auto hidden lg:block">
                                <Link to="/contact">
                                    <button className="button button-primary button-small flex items-center gap-2 hover:!shadow-none hover:!transform-none">
                                        Explore All
                                        <ArrowRight className="w-4 h-4 ml-1" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Scrollable Content */}
                    <div className="lg:w-[75%] flex flex-col gap-32">


                        {phases.map((phase) => (
                            <div key={phase.id} id={phase.id} className="scroll-mt-32">
                                <div className="mb-8">
                                    <h3 className="text-3xl md:text-4xl text-white font-medium">
                                        <TypewriterText text={phase.header} />
                                    </h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {phase.items.map((item, idx) => (
                                        <div key={idx} className="card group flex flex-col h-full">
                                            <h3 className="card-title">
                                                {item.title}
                                            </h3>
                                            <p className="card-description flex-grow line-clamp-3">
                                                {item.description}
                                            </p>
                                            <Link to={(item as any).link || "#"} className="card-cta mt-auto">
                                                Explore <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatWeDoSection;
