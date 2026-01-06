"use client";

import { ArrowRight, Lightbulb, Package, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

const phases = [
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

const PhaseCard = ({ phase, index }: { phase: (typeof phases)[0], index: number }) => {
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

export const TheSolution = () => {
    return (
        <section className="bg-black relative z-20 md:py-32 border-t border-white/20">
            <div className="container-custom mx-auto px-4 md:px-6">

                {/* Intro Header */}
                <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">Section 2: The Solution</span>
                    <h2 className="text-4xl md:text-6xl font-medium text-white mb-6 leading-tight">
                        Product Strategy That<br />
                        <span className="text-zinc-500">Answers The Hard Questions.</span>
                    </h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                        Before you invest <span className="text-white font-semibold">$50K-$200K</span> in development, we help you validate, prioritize, and plan the product that users will actually pay for.
                    </p>
                </div>

                {/* Grid Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
                    {phases.map((phase, index) => (
                        <PhaseCard key={phase.id} phase={phase} index={index} />
                    ))}
                </div>

                {/* Final CTA */}
                <div className="mt-20 text-center">
                    <button className="bg-[#FF5F15] hover:opacity-90 text-white font-bold text-xs tracking-widest px-10 py-5 rounded-full transition-all flex items-center gap-2 uppercase mx-auto shadow-[0_0_20px_rgba(255,95,21,0.3)] hover:shadow-[0_0_30px_rgba(255,95,21,0.5)] hover:-translate-y-1">
                        Start Strategy Phase
                        <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                    <p className="mt-4 text-xs text-zinc-500">
                        Typical timeline: 4-5 weeks
                    </p>
                </div>

            </div>
        </section>
    );
};
