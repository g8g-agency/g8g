"use client";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Trophy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import TypewriterText from "@/components/TypewriterText";

const caseStudies = [
    {
        id: "velos-motors",
        tags: ["#AUTOMOTIVE", "#SUSTAINABLE TECH"],
        title: "Velos Motors – The Next Gen EV",
        clientName: "VELOS MOTORS",
        location: "AUSTIN, TX",
        techStack: "Webflow, Three.js, GSAP Animation",
        timeline: "4 months",
        image: "/assets/velos-motors.png",
        imageGradient: "from-blue-100 to-indigo-50",
        results: [
            "15k pre-orders generated in first 48 hours",
            "60% increase in average session duration",
            "Winner of \"Best UI\" at Web Design Awards 2025",
            "Seamless 3D model configuration"
        ],
        description: "A cinematic web experience for the launch of the Model-V electric roadster, focused on immersive storytelling and conversion."
    },
    {
        id: "lumina-architects",
        tags: ["#ARCHITECTURE", "#REAL ESTATE"],
        title: "Lumina Architects — Portfolio Redesign",
        clientName: "LUMINA ARCHITECTS",
        location: "COPENHAGEN, DK",
        techStack: "Next.js, Sanity CMS, Vercel",
        timeline: "3 months",
        image: "/assets/lumina-architects.png",
        imageGradient: "from-emerald-100 to-teal-50",
        results: [
            "40% increase in inquiry-to-meeting conversion",
            "Seamless high-res image loading via lazy-load",
            "Rebranded digital identity aligned with luxury",
            "Perfect 100 Lighthouse performance score"
        ],
        description: "Minimalist digital portfolio for an award-winning architecture firm, prioritizing visual impact and content manageability."
    },
    {
        id: "greencore-energy",
        tags: ["#B2B", "#ENERGY"],
        title: "GreenCore Energy — Corporate Platform",
        clientName: "GREENCORE ENERGY",
        location: "BERLIN, DE",
        techStack: "WordPress, React, HubSpot",
        timeline: "5 months",
        image: "/assets/greencore-energy.png",
        imageGradient: "from-orange-100 to-red-50",
        results: [
            "2x lead generation for enterprise partnerships",
            "Clearer stakeholder communication via portal",
            "98/100 Google PageSpeed Performance score",
            "Integrated investor relations dashboard"
        ],
        description: "Corporate presence for a global solar infrastructure provider, streamlining complex data into an accessible narrative."
    }
];

const CaseStudiesSection = () => {
    return (
        <section className="relative pt-0 pb-24 bg-white text-zinc-900 overflow-hidden">
            <div className="container-custom mx-auto px-6 md:px-12 relative z-10 space-y-32">

                {/* Section Header */}
                <div className="text-center mb-16 md:mb-24">
                    <h2 className="text-4xl md:text-6xl font-medium text-zinc-900 leading-tight">
                        <TypewriterText text="Our Previous Clients" />
                    </h2>
                </div>

                {caseStudies.map((study, index) => (
                    <motion.div
                        key={study.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                    >
                        {/* Image / Mockup Area */}
                        <div className="w-full lg:w-1/2 aspect-[4/3] lg:aspect-square relative rounded-3xl overflow-hidden bg-[#e8eada] group">
                            {/* Conditional Image Rendering */}
                            {study.image ? (
                                <img
                                    src={study.image}
                                    alt={study.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <>
                                    <div className={`absolute inset-0 bg-gradient-to-br ${study.imageGradient} opacity-20`} />
                                    <div className="absolute inset-0 flex items-center justify-center p-12">
                                        <div className="w-full h-full bg-white/40 backdrop-blur-sm rounded-3xl border border-white/50 shadow-sm flex items-center justify-center">
                                            <Trophy className="w-24 h-24 text-zinc-400/50" />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Content Area */}
                        <div className="w-full lg:w-1/2 pt-4">

                            {/* Tags */}
                            <div className="flex flex-wrap gap-x-3 gap-y-2 mb-6 text-[10px] md:text-xs font-bold tracking-[0.1em] text-zinc-500 uppercase">
                                {study.tags.map(tag => <span key={tag}>{tag}</span>)}
                            </div>

                            {/* Title */}
                            <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.1] text-black mb-8">
                                {study.title}
                            </h3>

                            {/* Badges */}
                            <div className="flex gap-3 mb-12">
                                <span className="px-4 py-2.5 bg-[#1a1a1a] rounded text-[10px] font-bold tracking-widest uppercase text-white cursor-default">
                                    {study.clientName}
                                </span>
                                <span className="px-4 py-2.5 bg-[#1a1a1a] rounded text-[10px] font-bold tracking-widest uppercase text-white cursor-default flex items-center gap-2">
                                    <span className="w-4 h-3 bg-red-800 rounded-[1px] inline-block" /> {/* Pseudo flag */}
                                    {study.location}
                                </span>
                            </div>

                            {/* Tech Stack & Timeline Grid */}
                            <div className="grid grid-cols-[2fr_1fr] gap-12 border-t border-zinc-100 py-10">
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">Tech Stack</h4>
                                    <p className="text-lg text-zinc-800 leading-relaxed">
                                        {study.techStack}
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">Timeline</h4>
                                    <p className="text-lg text-zinc-800">
                                        {study.timeline}
                                    </p>
                                </div>
                            </div>

                            {/* Results */}
                            <div className="space-y-6 pt-2 border-t border-zinc-100 py-10">
                                <h4 className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">Results</h4>
                                <ul className="space-y-4">
                                    {study.results.map((result, i) => (
                                        <li key={i} className="text-lg text-zinc-800 font-normal block pl-0">
                                            {result}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <div className="mt-4">
                                <Button
                                    asChild
                                    className="bg-[#FF5F15] hover:bg-[#FF5F15]/90 text-white hover:text-white rounded-full px-8 py-7 text-xs font-bold tracking-widest uppercase transition-all shadow-none"
                                >
                                    <Link to="/portfolio">
                                        <span className="mr-3">Explore</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </Button>
                            </div>

                        </div>
                    </motion.div>
                ))}

            </div>
        </section>
    );
};

export default CaseStudiesSection;
