"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Search, PenTool, Terminal, ShieldCheck, Rocket } from "lucide-react";
import { useRef } from "react";

const steps = [
    {
        id: "01",
        title: "Discovery & Strategy",
        duration: "2 Weeks",
        icon: Search,
        description: "We dive deep into your business logic, market gaps, and user needs to build a rock-solid foundation.",
        image: null,
        details: ["Market Research", "User Personas", "Technical Feasibility"]
    },
    {
        id: "02",
        title: "Design",
        duration: "3-4 Weeks",
        icon: PenTool,
        description: "We craft intuitive, high-converting interfaces that look premium and feel seamless.",
        image: null,
        details: ["Wireframing", "UI/UX Design", "Interactive Prototypes"]
    },
    {
        id: "03",
        title: "Development",
        duration: "6-8 Weeks",
        icon: Terminal,
        description: "We write clean, scalable code using modern stacks to ensure performance and security.",
        image: null,
        details: ["Frontend Build", "Backend Logic", "API Integration"]
    },
    {
        id: "04",
        title: "Testing",
        duration: "1-2 Weeks",
        icon: ShieldCheck,
        description: "Rigorous QA testing to squash bugs and ensure your product handles real-world traffic.",
        image: null,
        details: ["Unit Testing", "Performance Testing", "Security Audits"]
    },
    {
        id: "05",
        title: "Launch",
        duration: "1 Week",
        icon: Rocket,
        description: "The big moment. We deploy, monitor, and optimize for a successful market entry.",
        image: null,
        details: ["Deployment", "Analytics Setup", "Post-Launch Support"]
    }
];

const ProcessSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    return (
        <section className="relative py-32 bg-black overflow-hidden" ref={containerRef}>
            <div className="container-custom mx-auto relative z-10 max-w-5xl px-6 md:px-12">

                <div className="text-center mb-24">
                    <span className="text-[#FF5F15] font-bold tracking-[0.2em] uppercase text-sm block mb-4">The Workflow</span>
                    <h2 className="text-4xl md:text-6xl font-medium text-white mb-6">The 5-Step System</h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">From abstract idea to tangible product in five structured sprints.</p>
                </div>

                {/* Vertical Timeline Container */}
                <div className="relative">
                    {/* Central Glowing Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-ml-0.5 bg-zinc-800 h-full">
                        <motion.div
                            style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
                            className="absolute top-0 w-full bg-[#FF5F15] shadow-[0_0_15px_#FF5F15] h-full"
                        />
                    </div>

                    <div className="space-y-24">
                        {steps.map((step, index) => (
                            <TimelineItem key={index} step={step} index={index} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

const TimelineItem = ({ step, index }: { step: typeof steps[0], index: number }) => {
    const isEven = index % 2 === 0;

    return (
        <div className={`relative flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>

            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black border-4 border-zinc-800 z-20 flex items-center justify-center shadow-xl group-hover:border-[#FF5F15] transition-colors duration-500">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F15]" />
            </div>

            {/* Content Card Side */}
            <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right group">
                <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative p-8 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md hover:border-[#FF5F15]/50 hover:bg-white/10 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(255,95,21,0.1)] group overflow-hidden ${!isEven ? 'md:mr-12 md:ml-auto' : 'md:ml-12 md:mr-auto'}`}
                >
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF5F15] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Glowing Gradient on Hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF5F15]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative z-10 flex flex-col gap-4">
                        <div className={`flex items-center gap-4 mb-2 ${isEven ? 'md:flex-row-reverse justify-end' : 'justify-start'}`}>
                            {/* Duration Pill Badge */}
                            {step.duration && (
                                <span className={`inline-flex items-center px-3 py-1 rounded-full bg-[#FF5F15] text-white text-xs font-bold uppercase tracking-wider shadow-lg ${isEven ? 'order-first' : 'order-last'}`}>
                                    {step.duration}
                                </span>
                            )}
                            <span className="text-4xl font-bold text-white/10 select-none group-hover:text-white/20 transition-colors">{step.id}</span>
                        </div>

                        <h3 className={`text-2xl font-bold text-white group-hover:text-[#FF5F15] transition-colors ${isEven ? 'md:text-right' : 'md:text-left'}`}>{step.title}</h3>
                        <p className={`text-zinc-400 leading-relaxed ${isEven ? 'md:text-right' : 'md:text-left'}`}>{step.description}</p>

                        {/* Optional Visual Aid Image */}
                        {step.image && (
                            <div className={`mt-4 rounded-xl overflow-hidden border border-white/10 shadow-lg ${isEven ? 'ml-auto' : 'mr-auto'} max-w-xs`}>
                                <img src={step.image} alt={step.title} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                        )}

                        <ul className={`flex flex-wrap gap-2 mt-4 opacity-60 group-hover:opacity-100 transition-opacity ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                            {step.details.map((detail, i) => (
                                <li key={i} className="text-xs font-bold uppercase tracking-wider px-2 py-1 border border-white/10 rounded-md text-zinc-500">
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>

            {/* Empty Spacer Side */}
            <div className="hidden md:block w-1/2" />
        </div>
    );
}

export default ProcessSection;
