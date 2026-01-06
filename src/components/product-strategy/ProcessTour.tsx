"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Search, ListFilter, Trophy, BarChart3, User, FileText, Layout, Map } from "lucide-react";

const weeks = [
    {
        id: 1,
        title: "Foundation & Research",
        icon: <Search className="w-5 h-5" />,
        days: "Week 1",
        activities: [
            {
                title: "Mon-Tue: Kickoff & Discovery",
                items: [
                    "2-hour kickoff workshop (you, your team, our strategists)",
                    "Homework: Gather existing docs, competitor list, user feedback",
                    "Output: Aligned understanding of business goals"
                ]
            },
            {
                title: "Wed-Fri: User Interviews",
                items: [
                    "We conduct 8-12 user interviews (we recruit OR use your contacts)",
                    "30-45 min each, recorded with permission",
                    "Questions about pain points, current workflows, alternatives"
                ]
            }
        ],
        deliverable: {
            title: "Interview Guide & Persona Draft",
            icon: <User className="w-8 h-8 text-[#FF5F15]" />,
            desc: "Structured interview scripts and initial persona hypotheses.",
            image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1600"
        }
    },
    {
        id: 2,
        title: "Analysis & Insights",
        icon: <BarChart3 className="w-5 h-5" />,
        days: "Week 2",
        activities: [
            {
                title: "Mon-Wed: Research Synthesis",
                items: [
                    "Analyze interview transcripts",
                    "Identify patterns and themes",
                    "Create user personas and journey maps",
                    "Pain point ranking matrix"
                ]
            },
            {
                title: "Thu-Fri: Feature Brainstorm",
                items: [
                    "Workshop with your team (2 hours)",
                    "Brain dump ALL possible features (no bad ideas)",
                    "Group into themes",
                    "Initial rough prioritization"
                ]
            }
        ],
        deliverable: {
            title: "User Personas & Feature List",
            icon: <FileText className="w-8 h-8 text-[#FF5F15]" />,
            desc: "Detailed personas and a master spreadsheet of potential features.",
            image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1600"
        },
        example: {
            client: "FinTech Client",
            desc: "We interviewed 12 freelancers. Discovered they weren't struggling with invoicing software complexity—they were stressed about cash flow unpredictability. Shifted entire product strategy."
        }
    },
    {
        id: 3,
        title: "Prioritization & Flow Design",
        icon: <ListFilter className="w-5 h-5" />,
        days: "Week 3",
        activities: [
            {
                title: "Mon-Tue: RICE Scoring Workshop",
                items: [
                    "Score every feature (Reach × Impact × Confidence ÷ Effort)",
                    "Debate and refine scores with your team",
                    "Clear MVP emerges from data, not opinions"
                ]
            },
            {
                title: "Wed-Fri: User Flow Mapping",
                items: [
                    "Map critical user journeys",
                    "Design onboarding flow",
                    "Identify friction points",
                    "Sketch wireflows (low-fidelity)"
                ]
            }
        ],
        deliverable: {
            title: "RICE Matrix & User Flows",
            icon: <Map className="w-8 h-8 text-[#FF5F15]" />,
            desc: "Scored feature matrix and key user journey diagrams.",
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1600"
        },
        example: {
            client: "E-commerce Client",
            desc: "Client had 43 features on wish list. RICE scoring showed 9 features delivered 85% of value. Cut scope by 65%, launched 4 months earlier, saved $87K."
        }
    },
    {
        id: 4,
        title: "Competitive Intel & Roadmap",
        icon: <Trophy className="w-5 h-5" />,
        days: "Week 4",
        activities: [
            {
                title: "Mon-Wed: Competitive Deep Dive",
                items: [
                    "Analyze 10-15 competitors",
                    "Feature-by-feature comparison",
                    "Pricing analysis",
                    "User review mining (Reddit, App Store, G2)"
                ]
            },
            {
                title: "Thu-Fri: Roadmap Planning",
                items: [
                    "Define MVP (months 1-3)",
                    "Plan Phase 2 (months 4-6)",
                    "Sketch Phase 3 (months 7-12)",
                    "Budget estimates per phase"
                ]
            }
        ],
        deliverable: {
            title: "Competitive Matrix & Roadmap",
            icon: <Layout className="w-8 h-8 text-[#FF5F15]" />,
            desc: "Detailed competitive landscape and phased product roadmap.",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
        },
        example: {
            client: "SaaS Client",
            desc: "Wanted to compete head-on with established player. Analysis revealed market gap in 'mobile-first' experience. Pivoted strategy, became category leader in mobile segment."
        }
    },
    {
        id: 5,
        title: "Metrics & Handoff",
        icon: <Calendar className="w-5 h-5" />,
        days: "Week 5",
        activities: [
            {
                title: "Mon-Wed: KPI Framework",
                items: [
                    "Define success metrics",
                    "Set targets (realistic vs. stretch)",
                    "Design analytics tracking plan",
                    "Create measurement dashboard mockup"
                ]
            },
            {
                title: "Thu: Final Presentation",
                items: [
                    "2-hour presentation of complete strategy",
                    "Q&A with stakeholders",
                    "Discuss next steps (design/development)"
                ]
            },
            {
                title: "Fri: Documentation & Handoff",
                items: [
                    "Deliver complete strategy package (100-150 pages)",
                    "Provide editable source files",
                    "30-day support for questions"
                ]
            }
        ],
        deliverable: {
            title: "Metrics Dashboard & Final Deck",
            icon: <BarChart3 className="w-8 h-8 text-[#FF5F15]" />,
            desc: "Comprehensive strategy deck and success measurement plan.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600"
        }
    }
];

export const ProcessTour = () => {
    const [activeWeek, setActiveWeek] = useState(0);

    return (
        <section className="bg-white py-24 px-6 md:px-12 text-black relative z-30 border-t border-zinc-100">
            <div className="max-w-7xl mx-auto">
                <div className="max-w-4xl mb-20">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">Section 4: Our Process Tour</span>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        A Behind-The-Scenes Look At<br />
                        <span className="text-zinc-500">Our 5-Week Strategy Sprint</span>
                    </h2>
                </div>

                {/* Timeline Navigation */}
                <div className="flex flex-wrap gap-4 mb-16 border-b border-zinc-100 pb-4">
                    {weeks.map((week, index) => (
                        <button
                            key={week.id}
                            onClick={() => setActiveWeek(index)}
                            className={`flex flex-col items-start p-4 rounded-xl transition-all duration-300 min-w-[140px] group
                            ${activeWeek === index ? "bg-zinc-50 border border-zinc-200 shadow-lg shadow-orange-500/10" : "bg-transparent border border-transparent hover:bg-zinc-50 opacity-60 hover:opacity-100"}`}
                        >
                            <span className="text-xs uppercase tracking-widest text-[#FF5F15] mb-2 block">{week.days}</span>
                            <div className={`flex items-center gap-2 font-bold text-sm md:text-base ${activeWeek === index ? "text-black" : "text-zinc-500 group-hover:text-black"}`}>
                                {week.icon}
                                {week.title}
                            </div>
                            {activeWeek === index && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="w-full h-0.5 bg-[#FF5F15] mt-4 rounded-full"
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="grid lg:grid-cols-12 gap-12 min-h-[500px]">

                    {/* Left: Schedule */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`content-${activeWeek}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="lg:col-span-7 space-y-10"
                        >
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 text-[#FF5F15] text-sm font-bold uppercase tracking-widest">
                                {weeks[activeWeek].days} Focus: {weeks[activeWeek].title}
                            </div>

                            <div className="space-y-8">
                                {weeks[activeWeek].activities.map((activity, i) => (
                                    <div key={i} className="pl-6 border-l-2 border-zinc-100 relative">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-[#FF5F15] shadow-sm" />
                                        <h3 className="text-xl font-bold mb-4 text-black">{activity.title}</h3>
                                        <ul className="space-y-3">
                                            {activity.items.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-zinc-600 text-lg leading-relaxed">
                                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-300 shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {weeks[activeWeek].example && (
                                <div className="mt-8 bg-zinc-50 border border-zinc-100 p-6 rounded-2xl">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-xs font-bold bg-orange-100 text-[#FF5F15] px-2 py-1 rounded uppercase tracking-wider">Real Example</span>
                                        <span className="text-xs text-zinc-500 uppercase tracking-widest">{weeks[activeWeek].example.client}</span>
                                    </div>
                                    <p className="text-zinc-600 italic leading-relaxed">"{weeks[activeWeek].example.desc}"</p>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>

                    {/* Right: Deliverables & Preview */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`preview-${activeWeek}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="lg:col-span-5"
                        >
                            <div className="bg-white border border-zinc-100 rounded-3xl p-8 h-full flex flex-col relative overflow-hidden group shadow-lg">
                                <div className="absolute inset-0 bg-gradient-to-br from-white to-zinc-50 opacity-50" />

                                <h4 className="relative z-10 text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6">Key Deliverable</h4>

                                <div className="relative z-10 flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center shadow-sm">
                                        {weeks[activeWeek].deliverable.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-black mb-1">{weeks[activeWeek].deliverable.title}</h3>
                                        <p className="text-zinc-500 text-sm">{weeks[activeWeek].deliverable.desc}</p>
                                    </div>
                                </div>

                                {/* Abstract Representation of Deliverable */}
                                <div className="relative z-10 flex-1 bg-zinc-50 rounded-xl border border-zinc-100 p-6 flex flex-col justify-center items-center group-hover:border-orange-200 transition-colors">
                                    <div className="w-full max-w-[200px] h-[140px] rounded bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-700 bg-orange-500/10" />

                                    <img
                                        src={weeks[activeWeek].deliverable.image}
                                        alt={weeks[activeWeek].deliverable.title}
                                        className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-90 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105 transform"
                                    />
                                    {/* Overlay for text readability if needed, but keeping it clean */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-xl" />


                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                </div>
            </div>
        </section>
    );
};
