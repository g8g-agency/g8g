"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { AlertTriangle, Wallet, Clock, Layers } from "lucide-react";
import React, { useRef } from "react";
import TypewriterText from "@/components/TypewriterText";
import { useIsMobile } from "@/hooks/use-mobile";

const challenges = [
    {
        icon: AlertTriangle,
        title: "87% Failure Rate",
        subtitle: "Poor Execution Kills Good Ideas",
        description: "Most projects fail not because of bad ideas, but because of poor execution, lack of validation, and technical debt that accumulates from day one.",
        gradient: "from-primary/20 via-primary/5 to-transparent",
        iconColor: "text-primary",
        videoSrc: "/videos/execution-video.mp4",
    },
    {
        icon: Wallet,
        title: "Budget Uncertainty",
        subtitle: "Hidden Costs & Scope Creep",
        description: "Traditional development often leads to ballooning costs. Without a clear roadmap and defined scope, 'minor' changes turn into major budget overruns.",
        gradient: "from-white/10 via-white/5 to-transparent",
        iconColor: "text-white",
        videoSrc: "/videos/hidden-costs-v2.mp4",
    },
    {
        icon: Clock,
        title: "Time to Market",
        subtitle: "Missing the Window",
        description: "Speed is a feature. Delays in development mean missed market opportunities and allowing competitors to capture your audience before you launch.",
        gradient: "from-primary/20 via-primary/5 to-transparent",
        iconColor: "text-primary",
        videoSrc: "/videos/missing-window-video.mp4",
    },
    {
        icon: Layers,
        title: "The Design-Development Gap",
        subtitle: "Beautiful but Broken",
        description: "Stunning designs often break during development. Our integrated approach ensures that what you see in the design is exactly what you get in the product.",
        gradient: "from-muted-foreground/20 via-muted-foreground/5 to-transparent",
        iconColor: "text-muted-foreground",
        videoSrc: "/videos/gap-video.mp4",
    },
];

const ChallengeCard = ({
    challenge,
    index,
    isActive,
    onVisibilityChange
}: {
    challenge: (typeof challenges)[0];
    index: number;
    isActive: boolean;
    onVisibilityChange: (index: number, isVisible: boolean) => void;
}) => {
    const container = useRef(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [isMuted, setIsMuted] = React.useState(true);
    const [userPaused, setUserPaused] = React.useState(false);

    const isMobile = useIsMobile();

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.6, 0]);
    const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -20]);
    // const blur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(0px) brightness(1)", "blur(4px) brightness(0.9)", "blur(10px) brightness(0.8)"]);

    // Track visibility for parent state
    // We use a separate useInView with a margin to detect "active" status more robustly
    const isInView = useInView(container, { margin: "-20% 0px -20% 0px" });

    React.useEffect(() => {
        onVisibilityChange(index, isInView);
    }, [isInView, index, onVisibilityChange]);

    // Handle Playback based on Active State
    React.useEffect(() => {
        if (isActive && !userPaused) {
            videoRef.current?.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else {
            videoRef.current?.pause();
            setIsPlaying(false);
        }
    }, [isActive, userPaused]);

    // Reset userPaused when card becomes active again? 
    // Usually better to keep it paused if user explicitly paused it, 
    // OR reset it to autoplay for "feed" like experience. 
    // Let's reset it if it re-enters view to ensure "autoplay" feel as requested.
    React.useEffect(() => {
        if (isActive) setUserPaused(false);
    }, [isActive]);


    const togglePlay = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        if (isPlaying) {
            videoRef.current?.pause();
            setIsPlaying(false);
            setUserPaused(true);
        } else {
            videoRef.current?.play();
            setIsPlaying(true);
            setUserPaused(false);
        }
    };

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setIsMuted(!isMuted);
    };

    return (
        <div
            ref={container}
            style={{
                position: "sticky",
                top: "120px",
                marginBottom: "10vh",
                willChange: isMobile ? "auto" : "transform",
            }}
        >
            <motion.div
                style={{
                    scale: isMobile ? 1 : scale,
                    opacity: isMobile ? 1 : opacity,
                    rotateX: isMobile ? 0 : rotateX,
                    y: isMobile ? 0 : y,
                    transformPerspective: 1000,
                    willChange: isMobile ? "auto" : "transform"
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
                    className="relative w-full border-t border-zinc-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] bg-white"
                    style={{
                        zIndex: 10 + index,
                        transform: "translateZ(0)",
                    }}
                >
                    {/* Solid White Background */}
                    <div className="absolute inset-0 bg-white z-0" />

                    {/* Card Content */}
                    <div className="relative p-8 md:p-12 lg:p-16 z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                            {/* Left Column: Title */}
                            <div className="lg:col-span-3">
                                <h3 className="text-xl md:text-2xl font-normal text-zinc-800 leading-tight">
                                    {challenge.title}
                                </h3>
                            </div>

                            {/* Middle Column: Description */}
                            <div className="lg:col-span-6 flex flex-col justify-center gap-8">
                                <div>
                                    <p className="text-3xl md:text-4xl lg:text-5xl font-normal text-black leading-[1.15] mb-6">
                                        {challenge.subtitle}
                                    </p>
                                    <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-xl">
                                        {challenge.description}
                                    </p>
                                </div>

                                <div>
                                    <Link to="/contact">
                                        <button className="bg-[#FF5F15] text-white px-8 py-4 rounded-full font-bold text-xs tracking-[0.2em] uppercase hover:opacity-90 transition-opacity flex items-center gap-2">
                                            Solve This Issue
                                            <span className="text-lg">→</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            {/* Right Column: Visual/Video */}
                            <div className="lg:col-span-3">
                                <div className="aspect-[3/4] rounded-2xl bg-zinc-100 flex items-center justify-center relative overflow-hidden group">
                                    {challenge.videoSrc ? (
                                        <div className="w-full h-full relative cursor-pointer" onClick={togglePlay}>
                                            <video
                                                ref={videoRef}
                                                src={challenge.videoSrc}
                                                className="w-full h-full object-cover"
                                                loop
                                                muted={isMuted}
                                                playsInline
                                            />

                                            {/* Play/Pause Button Overlay */}
                                            <div className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
                                                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-xl transition-transform transform hover:scale-110">
                                                    {isPlaying ? (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" className="translate-x-0"><rect x="6" y="4" width="4" height="16" fill="white" /><rect x="14" y="4" width="4" height="16" fill="white" /></svg>
                                                    ) : (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="white" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" className="translate-x-1"><polygon points="5 3 19 12 5 21 5 3" fill="white" /></svg>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Mute/Unmute Toggle Button */}
                                            <div
                                                className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm p-3 rounded-full text-white transition-all hover:bg-black/70 hover:scale-110 z-20 cursor-pointer"
                                                onClick={toggleMute}
                                            >
                                                {isMuted ? (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z" /><line x1="23" x2="1" y1="9" y2="15" /></svg>
                                                ) : (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
                                                )}
                                            </div>

                                            {/* Status Badge */}
                                            <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-medium uppercase tracking-wider">
                                                {isPlaying ? 'Playing' : 'Paused'}
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200" />
                                            <div className={`relative z-10 p-6 rounded-2xl bg-white shadow-lg ${challenge.iconColor}`}>
                                                <challenge.icon className="w-16 h-16" />
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const ChallengesSection = () => {
    // Parent state to track which cards are currently visible
    const [visibleCards, setVisibleCards] = React.useState<Set<number>>(new Set());

    const handleVisibilityChange = React.useCallback((index: number, isVisible: boolean) => {
        setVisibleCards(prev => {
            const newSet = new Set(prev);
            if (isVisible) {
                newSet.add(index);
            } else {
                newSet.delete(index);
            }
            return newSet;
        });
    }, []);

    // Determine active card: The one with the HIGHEST index among visible ones
    // (Since sticky cards stack, the last one in the DOM that is visible is the "top" one physically)
    const activeIndex = React.useMemo(() => {
        if (visibleCards.size === 0) return -1;
        return Math.max(...Array.from(visibleCards));
    }, [visibleCards]);

    return (
        <section className="relative pt-20 pb-0 bg-background">
            <div className="w-full relative z-10">

                {/* Section Header */}
                <div className="w-full px-8 md:px-12 lg:px-16 mb-24 lg:mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-4"
                    >
                        <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium text-black tracking-tighter">
                            <TypewriterText text="Eliminate " />
                            <span className="text-zinc-400">
                                <TypewriterText text="Development Risk" delay={1} />
                            </span>
                        </h2>
                        <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl leading-relaxed">
                            Why do <span className="text-[#FF5F15] font-semibold">87%</span> of digital projects fail?
                        </p>
                    </motion.div>
                </div>

                {/* Cards Container */}
                <div className="relative pb-0">
                    {challenges.map((challenge, index) => (
                        <ChallengeCard
                            key={index}
                            challenge={challenge}
                            index={index}
                            isActive={index === activeIndex}
                            onVisibilityChange={handleVisibilityChange}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default ChallengesSection;
