"use client";

import { Link } from "react-router-dom";
import { ArrowRight, Zap, Target, ShieldCheck, DollarSign, Trophy, RefreshCw } from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

const differentiators = [
    {
        icon: Zap,
        title: "Speed",
        subtitle: "Traditional: 24-48 weeks | Us: 10-16 weeks",
        description: "We use modern stacks, component libraries, and AI-assisted development to cut timelines in half without cutting corners.",
    },
    {
        icon: Target,
        title: "Strategic Scoping",
        subtitle: "Traditional: Build Everything | Us: Prioritize Core",
        description: "We ruthlessly prioritize the 5-10 core features that actually validate your market, saving you budget and time.",
    },
    {
        icon: ShieldCheck,
        title: "Production Code",
        subtitle: "Traditional: Throwaway | Us: Scalable Base",
        description: "We build on scalable architecture from day one. No 'rewrite everything' phase when you hit 10k users.",
    },
    {
        icon: DollarSign,
        title: "Transparent Pricing",
        subtitle: "Traditional: Estimates | Us: Fixed Price",
        description: "Detailed SOWs and milestone-based payments mean zero surprise costs. We deliver on budget, every time.",
    },
    {
        icon: Trophy,
        title: "End-to-End Ownership",
        subtitle: "Traditional: Silos | Us: Unified Team",
        description: "One cross-functional team handles everything from strategy to design to dev. No context lost in handoffs.",
    },
    {
        icon: RefreshCw,
        title: "Launch & Learn",
        subtitle: "Traditional: Launch & Leave | Us: Iterate",
        description: "Strategy doesn't end at deployment. We set up the analytics and feedback tools you need to iterate fast.",
    }
];

const MvpWhyChooseUs = () => {
    return (
        <section className="min-h-screen bg-black relative z-20 border-t border-white/20 py-16 md:py-32">
            <div className="w-full px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">

                    {/* Left Column - Sticky Sidebar */}
                    <div className="lg:w-[25%] lg:pr-12">
                        <div className="sticky top-32 flex flex-col justify-between h-auto lg:h-[calc(100vh-16rem)]">
                            <div className="flex flex-col gap-6">
                                <button
                                    className="text-left text-3xl md:text-5xl lg:text-6xl text-white font-medium transition-colors duration-300"
                                >
                                    Differentiation
                                </button>
                                <p className="text-zinc-500 text-lg max-w-xs mt-4">
                                    Why startup teams choose us over traditional agencies.
                                </p>
                            </div>

                            <div className="mt-12 lg:mt-auto">
                                <Link to="/contact">
                                    <button className="bg-[#FF5F15] hover:bg-[#FF5F15]/90 text-white font-bold text-xs tracking-widest px-8 py-4 rounded-full transition-all flex items-center gap-2 uppercase">
                                        Partner With Us
                                        <ArrowRight className="w-4 h-4 ml-1" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Content */}
                    <div className="lg:w-[75%] flex flex-col gap-32">
                        <div className="scroll-mt-32">
                            <div className="mb-8">
                                <h3 className="text-3xl md:text-4xl text-white font-medium">
                                    <TypewriterText text="Why Teams Choose Us for MVP Development" />
                                </h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
                                {differentiators.map((item, idx) => (
                                    <div key={idx} className="group border-r border-b border-white/10 p-6 md:p-8 flex flex-col h-full hover:bg-white/5 transition-colors">
                                        <h4 className="text-xl font-normal text-white mb-2">
                                            {item.title}
                                        </h4>
                                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4 border-l-2 border-[#FF5F15] pl-2 line-clamp-2">
                                            {item.subtitle}
                                        </p>
                                        <p className="text-sm text-zinc-400 leading-relaxed mb-8 flex-grow">
                                            {item.description}
                                        </p>
                                        <div className="flex items-center text-xs font-bold tracking-widest text-white mt-auto cursor-pointer">
                                            <span className="uppercase mr-2">The Difference</span>
                                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                        </div>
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

export default MvpWhyChooseUs;
