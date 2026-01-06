"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Code2,
    Database,
    Lock,
    BrainCircuit,
    Cloud,
    Layers,
    Smartphone,
    Server,
    Cpu,
    Globe,
    Zap,
    Box,
    Terminal,
    Shield,
    CreditCard
} from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

// Category definitions matching the user's stack but styled for the new layout
const categories = [
    { id: "frontend", label: "FRONTEND" },
    { id: "backend", label: "BACKEND" },
    { id: "auth", label: "AUTH & PAYMENTS" },
    { id: "ai", label: "AI/ML" },
    { id: "devops", label: "DEVOPS" }
];

const technologies = {
    frontend: [
        { name: "Next.js 14", icon: Globe },
        { name: "React 18", icon: Code2 },
        { name: "Tailwind CSS", icon: PaletteIcon }, // Need a custom component or generic
        { name: "TypeScript", icon: FileCode2 },
        { name: "shadcn/ui", icon: Layers },
    ],
    backend: [
        { name: "Node.js", icon: Server },
        { name: "tRPC", icon: Zap },
        { name: "PostgreSQL", icon: Database },
        { name: "Prisma", icon: Box },
        { name: "Redis", icon: Cpu },
    ],
    auth: [
        { name: "Clerk", icon: Shield },
        { name: "NextAuth", icon: Lock },
        { name: "Stripe", icon: CreditCard },
        { name: "OAuth", icon: Key },
    ],
    ai: [
        { name: "OpenAI GPT-4", icon: BrainCircuit },
        { name: "Claude 3", icon: Sparkles },
        { name: "HuggingFace", icon: Smile },
        { name: "Pinecone", icon: Database }, // Vector DB
    ],
    devops: [
        { name: "Vercel", icon: Triangle },
        { name: "GitHub Actions", icon: GitBranch },
        { name: "Sentry", icon: AlertCircle },
        { name: "CloudFlare", icon: Cloud },
    ]
};

// Helper components for specific icons if needed, or just map standard Lucide ones close enough
import {
    Palette as PaletteIcon,
    FileCode2,
    Key,
    Sparkles,
    Smile,
    Triangle,
    GitBranch,
    AlertCircle
} from "lucide-react";


const MvpTechStackSection = () => {
    const [activeTab, setActiveTab] = useState("frontend");

    return (
        <section className="py-24 md:py-32 bg-white text-black border-t border-zinc-200 overflow-hidden">
            <div className="w-full">

                {/* Header & Tabs Container */}
                <div className="container mx-auto px-6 md:px-12 mb-16">
                    <div className="mb-16 md:mb-24">
                        <h2 className="text-5xl md:text-7xl font-medium mb-6 leading-tight tracking-tight max-w-4xl">
                            Frameworks & <br />
                            technologies we use
                        </h2>
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap gap-4 md:gap-8 border-b border-zinc-100 pb-1">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`px-6 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 rounded-lg ${activeTab === cat.id
                                    ? "bg-black text-white"
                                    : "text-zinc-500 hover:text-black bg-transparent"
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tech Grid (Full Width) */}
                <div className="min-h-[500px] w-full border-t border-zinc-200">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-2 lg:grid-cols-4 w-full"
                        >
                            {technologies[activeTab as keyof typeof technologies].map((tech, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col justify-between p-6 md:p-12 lg:p-16 h-[300px] md:h-[400px] border-r border-b border-zinc-200 hover:bg-zinc-50 transition-colors duration-300 group"
                                >
                                    <div className="text-zinc-400 group-hover:text-black transition-colors duration-300">
                                        <tech.icon className="w-12 h-12 md:w-16 md:h-16 stroke-1" />
                                    </div>

                                    <span className="text-2xl md:text-3xl font-medium text-black">
                                        {tech.name}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
};

export default MvpTechStackSection;

