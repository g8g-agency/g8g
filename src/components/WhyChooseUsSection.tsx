"use client";

import { motion } from "framer-motion";
import {
    Clock,
    Shield,
    Target,
    Zap,
    Layers,
    ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import TypewriterText from "@/components/TypewriterText";

const features = [
    {
        icon: <Shield className="w-8 h-8 md:w-10 md:h-10 text-zinc-900" />,
        title: "Radical Transparency",
        description: "Fixed pricing, clear milestones, realistic timelines. The 33-33-34 payment structure protects both of us. No scope creep, max 2-3 revisions, change orders documented."
    },
    {
        icon: <Target className="w-8 h-8 md:w-10 md:h-10 text-zinc-900" />,
        title: "Focus Over Breadth",
        description: "We do three things exceptionally: Product Development, UI/UX Design, and Web Development. That's it. No dabbling in marketing, branding, or services that dilute our expertise."
    },
    {
        icon: <Layers className="w-8 h-8 md:w-10 md:h-10 text-zinc-900" />,
        title: "Right-Sized Solutions",
        description: "Starting a startup? Here's a $15K MVP that validates your idea. Scaling a business? Here's a $75K platform built to grow. Enterprise transformation? Let's talk $150K+ with real ROI projections."
    },
    {
        icon: <Clock className="w-8 h-8 md:w-10 md:h-10 text-zinc-900" />,
        title: "Honest Timelines",
        description: "Small project: 3-8 weeks. Medium project: 12-16 weeks. Large project: 24-48 weeks. Add 20% buffer? We already did. That's the actual timeline."
    },
    {
        icon: <Zap className="w-8 h-8 md:w-10 md:h-10 text-zinc-900" />,
        title: "Modern Stack, Not Buzzwords",
        description: "We use Next.js 14+, React, Tailwind CSS — not because they're trendy, but because they're fast, maintainable, and won't need a complete rewrite in 2 years."
    },
    {
        icon: <ArrowRight className="w-8 h-8 md:w-10 md:h-10 text-zinc-900" />,
        title: "Future Proof",
        description: "Scalable architecture designed to grow with your user base. From 100 to 100,000 users, your platform remains stable, secure, and performant."
    }
];

const stats = [
    {
        value: "87%",
        label: "of agencies fail clients with overpromising"
    },
    {
        value: "90%+",
        label: "On-time delivery by setting realistic expectations"
    },
    {
        value: "40%+",
        label: "of our work comes from referrals — because honesty builds trust"
    }
];

const WhyChooseUsSection = () => {
    return (
        <section className="relative pt-24 md:pt-32 pb-0 bg-white text-zinc-900 overflow-hidden">
            <div className="container-custom mx-auto px-6 md:px-12 relative z-10">

                {/* Header */}
                <div className="mb-20 md:mb-28 text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-8 leading-tight text-zinc-900">
                        <TypewriterText text="We Won't Sell You What You Don't Need" />
                    </h2>
                    <p className="text-xl md:text-2xl text-zinc-500">
                        Most agencies tell you what you want to hear. <br className="hidden md:block" />
                        <span className="text-zinc-900">We tell you what you need to know.</span>
                    </p>
                </div>
            </div>

            {/* Features Grid */}
            <div className="w-full mb-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200 w-full">
                    {features.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="flex flex-col items-start text-left p-10 border-r border-b border-zinc-200 hover:bg-zinc-50 transition-colors duration-300"
                        >
                            <div className="mb-6">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-medium text-zinc-900 mb-4">{item.title}</h3>
                            <p className="text-lg text-zinc-600 leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="container-custom mx-auto px-6 md:px-12 relative z-10">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-0 border-t border-b border-zinc-200 py-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center px-4">
                            <div className="text-4xl md:text-5xl font-bold text-zinc-900 mb-4">{stat.value}</div>
                            <p className="text-zinc-500 text-sm md:text-base font-medium uppercase tracking-wide">{stat.label}</p>
                        </div>
                    ))}
                </div>



            </div>
        </section>
    );
};

export default WhyChooseUsSection;
