"use client";

import { useState } from "react";
import { ArrowRight, Lightbulb, Check, TrendingUp, Users, DollarSign, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data for The Solution ---
const solutionPhases = [
    {
        id: "phase-1",
        number: "01",
        title: "Problem Definition",
        fullTitle: "Phase 1: Problem Definition",
        week: "Week 1",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "Define the exact problem (not symptoms)",
                    "Identify target user with precision",
                    "Analyze why current solutions fail",
                    "Craft unique value proposition"
                ]
            },
            {
                title: "Real Example",
                subtitle: "FinTech Client",
                isHighlight: true,
                description: "Client thought they were solving 'payment processing.' We discovered they were solving 'cash flow anxiety for freelancers.' Changed everything."
            }
        ]
    },
    {
        id: "phase-2",
        number: "02",
        title: "User Research",
        fullTitle: "Phase 2: User Research",
        week: "Weeks 1-2",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "Conduct 8-12 user interviews",
                    "Create detailed user personas",
                    "Map current user workflows",
                    "Identify pain points ranked by severity"
                ]
            },
            {
                title: "Real Example",
                subtitle: "SaaS Client",
                isHighlight: true,
                description: "Research revealed 3 distinct personas: Solo ($50/mo), Teams ($200/mo), and Agencies ($800/mo). Each needed different features."
            }
        ]
    },
    {
        id: "phase-3",
        number: "03",
        title: "Prioritization",
        fullTitle: "Phase 3: Prioritization",
        week: "Week 2-3",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "List ALL possible features",
                    "Score using RICE framework",
                    "Create MVP vs Phase 2 roadmap",
                    "Calculate ROI for each feature"
                ]
            },
            {
                title: "Real Example",
                subtitle: "E-Commerce Client",
                isHighlight: true,
                description: "Client wanted 40 features. Prioritization showed 8 features delivered 80% of value. Saved $65K and launched 3 months earlier."
            }
        ]
    },
    {
        id: "phase-4",
        number: "04",
        title: "User Flows",
        fullTitle: "Phase 4: User Flows",
        week: "Week 3-4",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "Map user movement through product",
                    "Design onboarding flows",
                    "Create error/failure state flows",
                    "Optimize for key actions"
                ]
            },
            {
                title: "Real Example",
                subtitle: "HealthTech App",
                isHighlight: true,
                description: "12-step onboarding reduced to 3 steps. Moved info to progressive disclosure. Completion rate went from 31% to 78%."
            }
        ]
    },
    {
        id: "phase-5",
        number: "05",
        title: "Competitor Analysis",
        fullTitle: "Phase 5: Competitive Analysis",
        week: "Week 4",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "Identify 10-15 competitors",
                    "Feature-by-feature comparison",
                    "Analyze pricing strategies",
                    "Review user feedback (G2, Reddit)"
                ]
            },
            {
                title: "Real Example",
                subtitle: "SaaS Client",
                isHighlight: true,
                description: "Market was saturated. We repositioned around '5-minute setup' vs competitors' '2-hour onboarding.' That became their wedge."
            }
        ]
    },
    {
        id: "phase-6",
        number: "06",
        title: "Product Roadmap",
        fullTitle: "Phase 6: Product Roadmap",
        week: "Week 4-5",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "Create phased development timeline",
                    "Resource allocation planning",
                    "Risk assessment & mitigation",
                    "Budget estimation per phase"
                ]
            },
            {
                title: "Real Example",
                subtitle: "Marketplace Client",
                isHighlight: true,
                description: "Roadmap showed: Month 1-3 (seller tools), Month 4-6 (buyers), Month 7-9 (open marketplace). Staged approach led to success."
            }
        ]
    },
    {
        id: "phase-7",
        number: "07",
        title: "Success Metrics",
        fullTitle: "Phase 7: Success Metrics",
        week: "Week 5",
        items: [
            {
                title: "What We Do",
                icon: <Lightbulb className="w-4 h-4 text-[#FF5F15]" />,
                content: [
                    "Define measurable success criteria",
                    "Set baseline and target metrics",
                    "Design analytics dashboard",
                    "Establish feedback loops"
                ]
            },
            {
                title: "Real Example",
                subtitle: "Metric Focus",
                isHighlight: true,
                description: "Client tracking 40 vanity metrics. We focused on 5 that mattered: WAU, Feature Adoption, Retention, NPS, and Revenue. Clarity = Better Decisions."
            }
        ]
    }
];

// --- Data for Why Choose Us ---
const whyDifferentItems = [
    { title: "We Do The Unglamorous Work", desc: "We'll tell you to cut features, delay launch, or pivot direction if research demands it. Even if it means a smaller project for us." },
    { title: "Data Over Opinions", desc: "Every recommendation is backed by user research, competitive analysis, or framework scoring. No \"I think...\" statements." },
    { title: "Founder-Led Strategy", desc: "You work directly with founders who've done this 18+ times. Not junior strategists learning on your dime." },
    { title: "Built For Developers", desc: "Our deliverables aren't abstract \"vision documents.\" They're detailed specs that developers can estimate and build from." },
    { title: "Honest Timelines", desc: "Strategy takes 5-6 weeks. Anyone promising \"2-week strategy\" is using templates, not doing real research." },
    { title: "Implementation Support", desc: "We don't just hand over a PDF and leave. We stay involved during development to ensure the strategy is executed correctly." }
];

const successMetricsHighlights = [
    { label: "Launch Rate", value: "89%", desc: "vs 64% avg", icon: <TrendingUp className="w-5 h-5 text-white" /> },
    { label: "PMF", value: "73%", desc: "< 12 months", icon: <Users className="w-5 h-5 text-white" /> },
    { label: "Saved", value: "$68K", desc: "avoided costs", icon: <DollarSign className="w-5 h-5 text-white" /> },
    { label: "Faster", value: "5.2mo", desc: "vs no-strategy", icon: <Clock className="w-5 h-5 text-white" /> },
];

const successMetricsSummary = [
    { label: "Capital Raised", value: "$12.8M", desc: "by strategy clients (past 18mo)" },
    { label: "User Satisfaction", value: "78%", desc: "avg for strategy-backed products" },
    { label: "Dev Cost Savings", value: "40%", desc: "due to clear scope & specs" },
];

const PhaseCard = ({ phase, index }: { phase: (typeof solutionPhases)[0], index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group border-r border-b border-white/10 p-8 flex flex-col h-full hover:bg-white/5 transition-colors"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <span className="text-[#FF5F15] font-mono text-xs font-bold tracking-widest block mb-2">
                        {phase.number} // {phase.week}
                    </span>
                    <h3 className="text-xl font-medium text-white group-hover:text-[#FF5F15] transition-colors duration-300">
                        {phase.title}
                    </h3>
                </div>
                <div className="bg-white/5 p-2 rounded-full group-hover:bg-[#FF5F15]/10 transition-colors duration-300">
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#FF5F15] transition-colors duration-300" />
                </div>
            </div>

            {/* Content Sections - What We Do */}
            <div className="flex-grow space-y-6 mb-8">
                {phase.items.filter(item => !item.isHighlight).map((item, i) => (
                    <div key={i} className="space-y-3">
                        <div className="flex items-center gap-2 text-white font-medium text-sm">
                            {item.icon}
                            {item.title}
                        </div>
                        <ul className="space-y-1.5 pl-6 border-l border-white/10">
                            {item.content?.slice(0, 3).map((line, idx) => (
                                <li key={idx} className="text-xs text-zinc-400 leading-relaxed">
                                    {line}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Highlight Section */}
            {phase.items.find(i => i.isHighlight) && (
                <div className="mt-auto pt-6 border-t border-white/10">
                    <div className="bg-white/5 rounded-xl p-4 group-hover:bg-[#FF5F15]/10 transition-colors duration-300">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Real Impact</span>
                            <div className="h-px bg-white/10 flex-grow"></div>
                        </div>
                        <p className="text-xs text-zinc-400 italic leading-relaxed">
                            "{phase.items.find(i => i.isHighlight)?.description}"
                        </p>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export const ProductStrategyCombined = () => {
    const [activeSection, setActiveSection] = useState<"solution" | "why-choose-us">("solution");

    // Scroll to top of content when switching (optional, but good UX)
    const handleSwitch = (section: "solution" | "why-choose-us") => {
        setActiveSection(section);
    };

    return (
        <section className="min-h-screen bg-black relative z-20 rounded-t-[3rem] border-t border-white/20 shadow-2xl py-24 md:py-32">
            <div className="w-full px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">

                    {/* Left Column - Sticky Sidebar Control */}
                    <div className="lg:w-[25%] lg:pr-12">
                        <div className="sticky top-32 flex flex-col justify-between h-[calc(100vh-16rem)]">
                            <div>
                                <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-8 block">
                                    Strategy & Design
                                </span>

                                {/* Toggle Menu */}
                                <div className="flex flex-col gap-6 mb-12">
                                    <button
                                        onClick={() => handleSwitch("solution")}
                                        className={`text-left text-2xl md:text-3xl transition-colors duration-300
                                        ${activeSection === "solution" ? "text-white font-medium" : "text-zinc-600 font-normal hover:text-zinc-400"}`}
                                    >
                                        The Solution
                                    </button>
                                    <button
                                        onClick={() => handleSwitch("why-choose-us")}
                                        className={`text-left text-2xl md:text-3xl transition-colors duration-300
                                        ${activeSection === "why-choose-us" ? "text-white font-medium" : "text-zinc-600 font-normal hover:text-zinc-400"}`}
                                    >
                                        Why Choose Us
                                    </button>
                                </div>

                                {/* Dynamic Context Description */}
                                <div className="hidden lg:block">
                                    <AnimatePresence mode="wait">
                                        {activeSection === "solution" ? (
                                            <motion.div
                                                key="solution-context"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                            >

                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="why-context"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                            >

                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            <div className="mt-auto hidden lg:block">
                                <button className="bg-[#FF5F15] hover:opacity-90 text-white font-bold text-xs tracking-widest px-8 py-4 rounded-full transition-all flex items-center gap-2 uppercase shadow-[0_0_20px_rgba(255,95,21,0.3)] hover:shadow-[0_0_30px_rgba(255,95,21,0.5)] hover:-translate-y-1">
                                    Start Strategy Phase
                                    <ArrowRight className="w-4 h-4 ml-1" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Dynamic Content Area */}
                    <div className="lg:w-[75%] min-h-[50vh]">
                        <AnimatePresence mode="wait">
                            {activeSection === "solution" ? (
                                <motion.div
                                    key="solution-grid"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="mb-12">
                                        <h3 className="text-3xl md:text-4xl font-medium text-white leading-tight max-w-3xl">
                                            Validate ideas before wasting development budget completely.
                                        </h3>
                                        <div className="h-px bg-white/10 w-full mt-8"></div>
                                    </div>
                                    {/* The Solution Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
                                        {solutionPhases.map((phase, index) => (
                                            <PhaseCard key={phase.id} phase={phase} index={index} />
                                        ))}
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="why-grid"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                    className="space-y-24"
                                >
                                    {/* Why We're Different Grid */}
                                    <div>
                                        <div className="flex items-center justify-between mb-12">
                                            <h3 className="text-3xl font-medium text-white">Why We're Different</h3>
                                            <div className="h-px bg-white/10 flex-1 ml-8"></div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
                                            {whyDifferentItems.map((item, i) => (
                                                <div key={i} className="group border-r border-b border-white/10 p-10 flex flex-col h-full hover:bg-white/5 transition-colors">
                                                    <div className="mb-6">
                                                        <div className="w-12 h-12 rounded-full bg-[#FF5F15]/10 flex items-center justify-center group-hover:bg-[#FF5F15] transition-colors duration-300">
                                                            <Check className="w-6 h-6 text-[#FF5F15] group-hover:text-white transition-colors duration-300" />
                                                        </div>
                                                    </div>
                                                    <h4 className="text-xl font-medium text-white mb-4">
                                                        {item.title}
                                                    </h4>
                                                    <p className="text-base text-zinc-400 leading-relaxed flex-grow">
                                                        {item.desc}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Success Metrics */}
                                    <div>
                                        <div className="flex items-center justify-between mb-8">
                                            <h3 className="text-2xl font-medium text-white">Success Metrics</h3>
                                            <div className="h-px bg-white/10 flex-1 ml-8"></div>
                                        </div>

                                        {/* Row 1 Highlights - Compact */}
                                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                            {successMetricsHighlights.map((stat, i) => (
                                                <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10 text-center hover:bg-white/10 transition-colors duration-300 group">
                                                    <div className="bg-[#FF5F15] w-10 h-10 rounded-xl shadow-[0_0_20px_rgba(255,95,21,0.3)] flex items-center justify-center mx-auto mb-4 rotate-3 group-hover:rotate-6 transition-transform">
                                                        {stat.icon}
                                                    </div>
                                                    <div className="text-3xl font-bold text-white mb-1 tracking-tight">{stat.value}</div>
                                                    <div className="font-medium text-zinc-300 mb-0.5 text-sm">{stat.label}</div>
                                                    <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide">{stat.desc}</div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Row 2 Summary - Compact */}
                                        <div className="grid md:grid-cols-3 gap-4">
                                            {successMetricsSummary.map((stat, i) => (
                                                <div key={i} className="p-6 rounded-xl border border-white/10 text-center hover:border-[#FF5F15]/50 transition-colors group cursor-default">
                                                    <div className="text-2xl font-bold text-white mb-2 group-hover:text-[#FF5F15] transition-colors">{stat.value}</div>
                                                    <div className="font-medium text-zinc-400 mb-0.5 text-sm">{stat.label}</div>
                                                    <div className="text-xs text-zinc-600">{stat.desc}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Uncomfortable Truth (Inside Why Content) */}
                                    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-left backdrop-blur-sm">
                                        <h3 className="text-lg font-bold mb-4 flex items-center gap-3 text-white">
                                            <span className="w-1.5 h-6 bg-[#FF5F15] rounded-full block"></span>
                                            The Uncomfortable Truth:
                                        </h3>
                                        <p className="text-base text-zinc-300 mb-6 leading-relaxed font-light">
                                            Strategy doesn't have flashy mockups. It's spreadsheets, interviews, and hard conversations. Most agencies skip straight to design because it's easier to sell "pretty screens."
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-6">
                                            <div className="text-xs text-zinc-500">
                                                <strong className="block text-white text-sm mb-1">Wrong Features</strong>
                                                Pretty designs for the wrong features = waste
                                            </div>
                                            <div className="text-xs text-zinc-500">
                                                <strong className="block text-white text-sm mb-1">Expensive Pivots</strong>
                                                Building fast without direction = expensive pivots
                                            </div>
                                            <div className="text-xs text-zinc-500">
                                                <strong className="block text-white text-sm mb-1">Zero Users</strong>
                                                Skipping research = products nobody wants
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Mobile CTA (visible only on small screens) */}
                        <div className="mt-12 text-center lg:hidden">
                            <button className="bg-[#FF5F15] hover:opacity-90 text-white font-bold text-xs tracking-widest px-10 py-5 rounded-full transition-all flex items-center gap-2 uppercase mx-auto shadow-[0_0_20px_rgba(255,95,21,0.3)] hover:shadow-[0_0_30px_rgba(255,95,21,0.5)] hover:-translate-y-1">
                                Start Strategy Phase
                                <ArrowRight className="w-4 h-4 ml-1" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
