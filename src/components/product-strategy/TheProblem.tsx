"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { AlertCircle, Layers, ListOrdered, EyeOff, X } from "lucide-react";
import { useRef } from "react";

const problems = [
    {
        icon: EyeOff,
        title: "Problem #1",
        subtitle: "Building For Assumptions, Not Users",
        video: "https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-308-large.mp4",
        description: (
            <div className="space-y-4">
                <p className="text-zinc-600 block mb-2 font-medium">Real Impact: 42% of startups fail due to no market need</p>
                <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> You think users want Feature X</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> You build Feature X for 6 months</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Users actually needed Feature Y</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> You've wasted time and money</li>
                </ul>
            </div>
        ),
        iconColor: "text-[#FF5F15]",
    },
    {
        icon: Layers,
        title: "Problem #2",
        subtitle: "Feature Bloat Kills MVPs",
        video: "https://assets.mixkit.co/videos/preview/mixkit-young-man-having-a-discussion-in-a-video-call-42999-large.mp4",
        description: (
            <div className="space-y-4">
                <p className="text-zinc-600 block mb-2 font-medium">Real Impact: 87% miss launch due to scope creep</p>
                <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> "Let's add social login, AI, marketplace..."</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Scope creeps from $40K to $120K</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Launch delayed by 8 months</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Product is too complex for first users</li>
                </ul>
            </div>
        ),
        iconColor: "text-[#FF5F15]",
    },
    {
        icon: ListOrdered,
        title: "Problem #3",
        subtitle: "No Clear Prioritization",
        video: "https://assets.mixkit.co/videos/preview/mixkit-colleagues-talking-in-an-office-meeting-3907-large.mp4",
        description: (
            <div className="space-y-4">
                <p className="text-zinc-600 block mb-2 font-medium">Real Impact: Average product wastes $84,973</p>
                <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Everything feels equally important</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Team debates feature priority for weeks</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Developers build what's easy, not value</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Budget runs out before core value delivered</li>
                </ul>
            </div>
        ),
        iconColor: "text-[#FF5F15]",
    },
    {
        icon: AlertCircle,
        title: "Problem #4",
        subtitle: "Competitor Blindness",
        video: "https://assets.mixkit.co/videos/preview/mixkit-business-woman-working-at-a-coffee-shop-40505-large.mp4",
        description: (
            <div className="space-y-4">
                <p className="text-zinc-600 block mb-2 font-medium">Real Impact: 19% fail due to being outcompeted</p>
                <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> "We're unique!" (but you're not)</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Build features that already exist</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Miss opportunities where competitors are weak</li>
                    <li className="flex items-center gap-3 text-zinc-600"><X className="w-4 h-4 text-[#FF5F15] shrink-0" /> Launch into a saturated market</li>
                </ul>
            </div>
        ),
        iconColor: "text-[#FF5F15]",
    },
];

const ProblemCard = ({ problem, index }: { problem: (typeof problems)[0]; index: number }) => {
    const container = useRef(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.6, 0]);
    const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -20]);
    const filter = useTransform(scrollYProgress, [0, 0.8, 1], ["blur(0px)", "blur(2px)", "blur(10px)"]);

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
                    rotateX,
                    y,
                    filter,
                    willChange: "transform, opacity, filter"
                }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.4,
                    ease: [0.25, 0.1, 0.25, 1],
                }}
            >
                {/* Card Container */}
                <div
                    className="relative w-full overflow-hidden border-b border-zinc-100"
                    style={{
                        zIndex: 10 + index,
                        transform: "translateZ(0)",
                    }}
                >
                    {/* Solid White Background */}
                    <div className="absolute inset-0 bg-white z-0" />

                    {/* Card Content */}
                    <div className="relative p-6 md:p-12 lg:p-16 z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                            {/* Left Column: Title (Width ~3 cols) */}
                            <div className="lg:col-span-3">
                                <h3 className="text-xl md:text-2xl font-normal text-zinc-800 leading-tight">
                                    {problem.title}
                                </h3>
                            </div>

                            {/* Middle Column: Description & Subtitle (Width ~5 cols) */}
                            <div className="lg:col-span-6 flex flex-col justify-center gap-8">
                                <div>
                                    <p className="text-3xl md:text-4xl lg:text-5xl font-normal text-black leading-[1.15] mb-6">
                                        {problem.subtitle}
                                    </p>
                                    <div className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-xl">
                                        {problem.description}
                                    </div>
                                </div>

                                {/* Orange CTA Button style match */}
                                <div>
                                    <Link to="/contact">
                                        <button className="bg-[#FF5F15] text-white px-8 py-4 rounded-full font-bold text-xs tracking-[0.2em] uppercase hover:opacity-90 transition-opacity flex items-center gap-2">
                                            Solve This Issue
                                            <span className="text-lg">→</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            {/* Right Column: Visual/Icon (Width ~4 cols) */}
                            <div className="lg:col-span-3">
                                <div className="aspect-[3/4] rounded-2xl bg-zinc-100 flex items-center justify-center relative overflow-hidden group">
                                    {/* Video or Fallback Icon */}
                                    {problem.video ? (
                                        <div className="absolute inset-0 z-10 bg-zinc-100">
                                            <video
                                                ref={(el) => {
                                                    if (el) {
                                                        el.muted = true; // Ensure muted is set
                                                        el.play().catch(() => {
                                                            // Autoplay was prevented
                                                            console.log("Autoplay prevented");
                                                        });
                                                    }
                                                }}
                                                src={problem.video}
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Gradient overlay for text contrast if needed, but keeping it clean for now */}
                                            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                                        </div>
                                    ) : (
                                        <>
                                            {/* Placeholder for video/image feeling */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200" />

                                            <div className={`relative z-10 p-6 rounded-2xl bg-white shadow-lg ${problem.iconColor}`}>
                                                <problem.icon className="w-16 h-16" />
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </motion.div >
        </div >
    );
};


export const TheProblem = () => {
    return (
        <section className="relative pt-12 md:pt-20 pb-24 px-0 bg-white">
            <div className="w-full relative z-10">

                {/* Section Header - Matching Design */}
                <div className="w-full px-6 md:px-12 lg:px-16 mb-24 lg:mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-4"
                    >
                        <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium text-black tracking-tighter">
                            The $100K <span className="text-zinc-400">Mistake</span>
                        </h2>
                        <div className="p-0 max-w-2xl mt-4">
                            <p className="text-xl md:text-2xl text-zinc-500 leading-relaxed mb-4 italic">
                                "We spent 9 months and $120K building our 'perfect' app. When we launched, crickets. Users said 'this isn't what we need.' We had built the wrong thing."
                            </p>
                            <p className="text-sm font-bold text-zinc-900 uppercase tracking-widest">
                                — Anonymous Founder
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Cards Container */}
                <div className="relative pb-0 max-w-[95%] mx-auto">
                    {problems.map((problem, index) => (
                        <ProblemCard key={index} problem={problem} index={index} />
                    ))}
                </div>

                {/* Footer Issue */}
                <div className="mt-32 text-center max-w-4xl mx-auto px-6">
                    <h3 className="text-3xl md:text-4xl font-normal text-black mb-6">
                        The Core Issue:
                    </h3>
                    <p className="text-2xl md:text-3xl text-zinc-600 leading-relaxed font-light">
                        You can't iterate your way out of a bad strategy. <br />
                        <span className="text-black font-medium underline decoration-[#FF5F15] underline-offset-4 decoration-2">You need to get it right before you write a single line of code.</span>
                    </p>
                </div>

            </div>
        </section>
    );
};
