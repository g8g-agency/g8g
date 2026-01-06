
import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const MvpHeroVisual = () => {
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
        <div
            className="relative digital-twin-box flex w-full h-[400px] lg:h-[600px] items-center justify-center lg:justify-end select-none mt-10 lg:mt-0"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Floating Glass Card (Main Element) */}
            <div className="animate-float relative z-10 perspective-1000">
                <motion.div
                    style={{ rotateX, rotateY, rotateZ: 0 }}
                    className="w-80 h-[420px] rounded-3xl relative preserve-3d transition-transform duration-100 hover:shadow-2xl hover:shadow-[#FF5F15]/20"
                >
                    {/* Glass Material */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl shadow-orange-900/20" />

                    {/* Inner Glow/Highlight */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#FF5F15]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Card Content Skeleton */}
                    <div className="absolute inset-6 flex flex-col gap-4">
                        {/* Header */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF5F15] to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
                                <div className="w-4 h-4 bg-white rounded-full opacity-90" />
                            </div>
                            <div className="h-3 w-24 bg-white/20 rounded-full" />
                        </div>

                        {/* Body Lines */}
                        <div className="space-y-3">
                            <div className="h-2 w-full bg-gradient-to-r from-white/10 to-transparent rounded-full" />
                            <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                            <div className="h-2 w-5/6 bg-white/10 rounded-full" />
                        </div>

                        {/* Abstract Visualization Area - MVP Focus */}
                        <div className="flex-1 rounded-xl bg-black/20 border border-white/5 relative overflow-hidden mt-2 group-hover:border-[#FF5F15]/30 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#FF5F15]/10 to-transparent opacity-50" />
                            {/* Animated Code/Builder mockup */}
                            <div className="absolute top-4 left-4 right-4 space-y-2">
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 rounded bg-white/10 animate-pulse" />
                                    <div className="flex-1 space-y-1 py-1">
                                        <div className="h-2 bg-white/10 rounded w-3/4" />
                                        <div className="h-2 bg-white/10 rounded w-1/2" />
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 rounded bg-white/10 animate-pulse delay-75" />
                                    <div className="flex-1 space-y-1 py-1">
                                        <div className="h-2 bg-white/10 rounded w-full" />
                                        <div className="h-2 bg-white/10 rounded w-2/3" />
                                    </div>
                                </div>
                            </div>

                            {/* Success Indicator */}
                            <div className="absolute bottom-4 right-4">
                                <div className="w-12 h-12 rounded-full border-2 border-[#FF5F15] flex items-center justify-center animate-[spin_10s_linear_infinite]">
                                    <div className="w-2 h-2 bg-[#FF5F15] rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating "Notification" Badge */}
                    <div className="absolute -left-6 bottom-20 bg-zinc-900/90 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl shadow-xl animate-[bounce_3s_infinite] flex items-center gap-2 delay-700">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-mono text-white/80">MVP Validated</span>
                    </div>

                </motion.div>
            </div>
        </div>
    );
};
