"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Calendar, DollarSign, ListTodo } from "lucide-react";
import React, { useRef } from "react";
import TypewriterText from "@/components/TypewriterText";

const problems = [
    {
        icon: Calendar,
        title: "6-12 Month Development Cycles",
        subtitle: "Too Slow",
        description: "Traditional agencies build everything. By the time you launch, competitors own the market and your funding runs dry.",
        stat: "Average agency MVP: 24-48 weeks",
        gradient: "from-[#FF5F15]/10 via-[#FF5F15]/5 to-transparent",
        iconColor: "text-[#FF5F15]",
        visual: "calendar"
    },
    {
        icon: DollarSign,
        title: "Scope Creep Kills Budgets",
        subtitle: "Over-Budget",
        description: "\"Let's add just one more feature\" turns $50K projects into $200K nightmares. No clear priorities = unlimited spend.",
        stat: "150% average budget overrun",
        gradient: "from-zinc-100 via-zinc-50 to-transparent",
        iconColor: "text-black",
        visual: "money"
    },
    {
        icon: ListTodo,
        title: "Building What Doesn't Matter",
        subtitle: "Wrong Features",
        description: "Teams build 50 features when users only need 5. Complexity kills adoption. Users abandon confused.",
        stat: "73% of features are never used",
        gradient: "from-[#FF5F15]/10 via-[#FF5F15]/5 to-transparent",
        iconColor: "text-[#FF5F15]",
        visual: "features"
    },
];

const VisualPlaceholder = ({ type }: { type: string }) => {
    if (type === "calendar") {
        return (
            <div className="w-full h-full flex items-center justify-center bg-zinc-100 rounded-xl relative overflow-hidden text-zinc-900 border border-zinc-200">
                <div className="grid grid-cols-7 gap-1 p-4 w-3/4 opacity-50">
                    {[...Array(28)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0.2 }}
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 2, delay: i * 0.05, repeat: Infinity }}
                            className="w-full aspect-square bg-[#FF5F15] rounded-sm"
                        />
                    ))}
                </div>
            </div>
        );
    }
    if (type === "money") {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 rounded-xl relative overflow-hidden text-zinc-900 border border-zinc-200">
                <motion.div
                    animate={{ y: [20, -20], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="text-6xl font-bold text-[#FF5F15]"
                >
                    $$$
                </motion.div>
                <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent" />
            </div>
        );
    }
    if (type === "features") {
        return (
            <div className="w-full h-full flex items-center justify-center bg-zinc-100 rounded-xl relative overflow-hidden p-8 border border-zinc-200">
                <div className="w-full space-y-3">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full border border-zinc-300 bg-white" />
                            <div className={`h-2 rounded-full w-full ${i > 1 ? 'bg-zinc-300' : 'bg-[#FF5F15]'}`} />
                            {i > 1 && <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 1, delay: 1 + (i * 0.2) }}
                                className="absolute h-[1px] bg-zinc-500 w-full left-0 top-1/2"
                            />}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    return null;
};

const ChallengeCard = ({
    problem,
    index,
}: {
    problem: (typeof problems)[0];
    index: number;
}) => {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.6, 0]);
    const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -20]);
    const blur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(0px) brightness(1)", "blur(4px) brightness(0.9)", "blur(10px) brightness(0.8)"]);

    return (
        <div
            ref={container}
            style={{
                position: "sticky",
                top: "120px",
                marginBottom: "10vh",
                willChange: "transform",
            }}
        >
            <motion.div
                style={{
                    scale,
                    opacity,
                    filter: blur,
                    rotateX,
                    y,
                    willChange: "transform, opacity, filter"
                }}
                className="relative w-full"
            >
                <div
                    className="relative w-full border-t border-zinc-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] bg-white"
                    style={{
                        zIndex: 10 + index,
                    }}
                >
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${problem.gradient} opacity-20`} />

                    <div className="relative p-6 md:p-12 lg:p-16 z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            {/* Left: Title */}
                            <div className="lg:col-span-4">
                                <h3 className="text-xl md:text-2xl font-medium text-zinc-800 mb-2">
                                    {problem.subtitle}
                                </h3>
                                <div className="text-4xl md:text-5xl font-bold text-[#FF5F15] mb-4">
                                    {index + 1}.
                                </div>
                            </div>

                            {/* Middle: Content */}
                            <div className="lg:col-span-5 flex flex-col justify-center gap-6">
                                <div>
                                    <h4 className="text-2xl md:text-3xl font-medium text-black mb-4">
                                        {problem.title}
                                    </h4>
                                    <p className="text-lg text-zinc-600 leading-relaxed max-w-xl">
                                        {problem.description}
                                    </p>
                                </div>
                                <div className="inline-block">
                                    <div className="px-4 py-2 rounded-full border border-[#FF5F15]/30 bg-[#FF5F15]/10 text-[#FF5F15] text-sm font-bold tracking-wide">
                                        {problem.stat}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Visual */}
                            <div className="lg:col-span-3">
                                <div className="aspect-square rounded-2xl bg-zinc-50 border border-zinc-100 p-2">
                                    <VisualPlaceholder type={problem.visual} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const MvpProblemSection = () => {
    return (
        <section className="relative py-32 bg-white text-zinc-900 border-t border-zinc-200">
            <div className="w-full relative z-10">
                {/* Header */}
                <div className="w-full px-8 md:px-12 lg:px-16 mb-24 lg:mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter mb-8 text-black">
                            Why Most MVPs <br />
                            <span className="text-[#FF5F15]">Fail</span>
                            <span className="text-zinc-400 ml-4 text-4xl md:text-6xl align-middle tracking-normal font-normal">
                                (And How to Avoid It)
                            </span>
                        </h2>
                        <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl leading-relaxed border-l-4 border-[#FF5F15] pl-6">
                            You don't need another failed product. You need strategic execution.
                        </p>
                    </motion.div>
                </div>

                {/* Cards */}
                <div className="relative pb-0 w-full">
                    {problems.map((problem, index) => (
                        <ChallengeCard
                            key={index}
                            problem={problem}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MvpProblemSection;
