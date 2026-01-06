"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Rocket,
    Laptop,
    BarChart3,
    BookOpen,
    Palette,
    ShieldCheck,
    Handshake,
    Check,
    Plus
} from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

const deliverables = [
    {
        title: "The Product",
        icon: Rocket,
        items: [
            "Fully functional web application",
            "Mobile-responsive design",
            "Production deployment",
            "Custom domain setup",
            "SSL certificate & security"
        ]
    },
    {
        title: "Technical Assets",
        icon: Laptop,
        items: [
            "Complete source code (GitHub)",
            "Dev & production environments",
            "Database schema & migrations",
            "API documentation",
            "CI/CD setup"
        ]
    },
    {
        title: "Analytics",
        icon: BarChart3,
        items: [
            "Google Analytics integration",
            "Error tracking setup",
            "Performance monitoring",
            "User behavior analytics",
            "Admin dashboard metrics"
        ]
    },
    {
        title: "Documentation",
        icon: BookOpen,
        items: [
            "Technical documentation",
            "User guides & tutorials",
            "Admin panel guide",
            "API reference",
            "Deployment guide"
        ]
    },
    {
        title: "Design Files",
        icon: Palette,
        items: [
            "Complete Figma files",
            "Design system docs",
            "Component library",
            "Brand assets",
            "Icon set"
        ]
    },
    {
        title: "Security",
        icon: ShieldCheck,
        items: [
            "Auth & authorization",
            "Data encryption",
            "GDPR compliance",
            "Security updates",
            "Backup system"
        ]
    },
    {
        title: "Support",
        icon: Handshake,
        items: [
            "2-week bug fixes",
            "Team training session",
            "Video walkthrough",
            "Slack/email support",
            "Knowledge transfer"
        ]
    }
];

const optionals = [
    "Extended support",
    "Feature additions",
    "Performance ops",
    "Advanced integrations",
    "White-label setup"
];

const stats = [
    {
        value: "3-24",
        label: "Weeks Timeline",
        description: "Flexible delivery speeds aligned with your go-to-market goals."
    },
    {
        value: "$5-150K",
        label: "Investment Range",
        description: "Optimized costs saving you 40-60% vs. traditional agencies."
    },
    {
        value: "85%+",
        label: "Launch Success",
        description: "Our rigorous validation process ensures higher market fit rates."
    },
    {
        value: "30%",
        label: "Faster Delivery",
        description: "AI-accelerated workflows reduce coding time significantly."
    }
];

const MvpDeliverablesSection = () => {
    return (
        <section className="relative bg-black text-white overflow-hidden border-t border-white/20">
            <div className="w-full relative z-10">

                {/* Header */}
                <div className="py-24 md:py-32 text-center max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-8 leading-tight text-white">
                        <TypewriterText text="Complete Deliverables" />
                    </h2>
                    <p className="text-xl md:text-2xl text-zinc-400">
                        We don't just send you a zip file. <br className="hidden md:block" />
                        <span className="text-white">You get a fully operational business foundation.</span>
                    </p>
                </div>

                {/* Main Deliverables Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/20">
                    {deliverables.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="flex flex-col justify-between p-6 md:p-12 lg:p-16 border-r border-b border-white/20 min-h-[450px] hover:bg-white/5 transition-colors duration-300 group"
                        >
                            <span className="text-zinc-500 font-medium text-lg">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <div className="mt-auto">
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#FF5F15] transition-colors">
                                    {item.title}
                                </h3>

                                <ul className="space-y-2">
                                    {item.items.slice(0, 3).map((subItem, i) => ( // Showing top 3 items to keep it clean like reference text
                                        <li key={i} className="text-zinc-400 text-base leading-relaxed">
                                            {subItem}
                                        </li>
                                    ))}
                                    {item.items.length > 3 && (
                                        <li className="text-zinc-600 text-sm mt-2 italic">+ {item.items.length - 3} more items</li>
                                    )}
                                </ul>
                            </div>
                        </motion.div>
                    ))}

                    {/* Optional Add-ons as the last grid item to fill space or separate */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="flex flex-col justify-between p-6 md:p-12 lg:p-16 border-r border-b border-white/20 min-h-[450px] hover:bg-white/5 transition-colors duration-300 group"
                    >
                        <span className="text-zinc-500 font-medium text-lg">
                            {String(deliverables.length + 1).padStart(2, '0')}
                        </span>
                        <div className="mt-auto">
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#FF5F15] transition-colors">
                                Optional Add-Ons
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {optionals.slice(0, 4).map((opt, i) => (
                                    <span key={i} className="text-zinc-400 text-base leading-relaxed block w-full">
                                        {opt}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                    {/* Stats Row - Attached to bottom */}
                    {stats.map((stat, index) => (
                        <motion.div
                            key={`stat-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                            className="flex flex-col justify-between p-6 md:p-12 lg:p-16 border-r border-b border-white/20 min-h-[450px] hover:bg-white/5 transition-colors duration-300 group"
                        >
                            <div>
                                <h3 className="text-4xl md:text-5xl font-medium text-white mb-2 group-hover:text-[#FF5F15] transition-colors">{stat.value}</h3>
                                <p className="text-lg font-bold text-zinc-400 uppercase tracking-wider mb-6">{stat.label}</p>
                            </div>

                            <p className="text-zinc-500 text-base leading-relaxed">
                                {stat.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div >
        </section >
    );
};

export default MvpDeliverablesSection;
