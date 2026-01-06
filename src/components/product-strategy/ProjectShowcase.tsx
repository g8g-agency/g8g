"use client";

import { Trophy, TrendingUp, Users, Target, ArrowRight, Quote, CheckCircle2, DollarSign, Clock, Layout, FileText, BarChart3, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const ProjectShowcase = () => {
    const caseStudies = [
        {
            title: "FinTech Platform",
            category: "FinTech",
            challenge: "We have $80K budget and 100 feature ideas. What do we build?",
            work: [
                { period: "Week 1-2", desc: "Interviewed 12 freelancers + 5 small business owners" },
                { period: "Week 3", desc: "RICE-scored 87 features, identified 11 MVP features" },
                { period: "Week 4", desc: "Competitive analysis revealed pricing gap" },
                { period: "Week 5", desc: "Created 12-month roadmap with clear decision points" }
            ],
            deliverables: [
                "4 user personas (Freelancer, Agency, etc.)",
                "87 features scored and prioritized",
                "MVP scope: $65K, 16 weeks (vs. $200K original)",
                "Competitive differentiation: 'Predictable cash flow'"
            ],
            results: [
                "Launched MVP in 18 weeks (2 weeks ahead)",
                "1,200 signups in first 3 months",
                "Raised $2.3M Series A (strategy docs used)",
                "82% user satisfaction (NPS: 67)"
            ],
            quote: "The strategy saved us from building a bloated product nobody wanted. We cut 76 features and launched with 11. Best $28K we've ever spent.",
            image: "https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        },
        {
            title: "HealthTech Telemedicine",
            category: "HealthTech",
            challenge: "We're building telehealth platform but so is everyone else. How do we stand out?",
            work: [
                { period: "Week 1-2", desc: "Interviewed 15 patients, 8 doctors, 4 clinic admins" },
                { period: "Week 3", desc: "Discovered underserved niche: rural elderly patients" },
                { period: "Week 4", desc: "Competitive gap: simple UI designed for 65+ users" },
                { period: "Week 5", desc: "Roadmap focused on accessibility features" }
            ],
            deliverables: [
                "3 primary personas (Elderly, Clinic, Caregiver)",
                "6 critical user flows optimized for accessibility",
                "Competitive positioning: 'Telehealth for grandparents'",
                "Feature roadmap with WCAG AAA compliance"
            ],
            results: [
                "Launched MVP targeting specific demographic",
                "4,200 users in 6 months (87% age 60+)",
                "94% user satisfaction (highest in category)",
                "Featured in AARP Magazine"
            ],
            quote: "Everyone was building 'Uber for doctors.' Strategy helped us find the underserved niche where we could win. Game changer.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1600"
        },
        {
            title: "E-commerce Marketplace",
            category: "Marketplace",
            challenge: "Two-sided marketplace: Do we launch with buyers or sellers first?",
            work: [
                { period: "Week 1-2", desc: "Interviewed 10 potential sellers, 10 potential buyers" },
                { period: "Week 3", desc: "Discovered seller supply was bottleneck, not buyer demand" },
                { period: "Week 4", desc: "Roadmap: Phase 1 (sellers), Phase 2 (invite buyers)" },
                { period: "Week 5", desc: "Success metrics defined per phase" }
            ],
            deliverables: [
                "Phased launch strategy (seller-first approach)",
                "3-phase roadmap with decision criteria",
                "MVP: Seller dashboard only ($45K, 14 weeks)",
                "Buyer-side features delayed to month 6"
            ],
            results: [
                "Launched seller tools in 16 weeks",
                "Onboarded 140 sellers in 3 months",
                "Invited buyers in month 5 (supply ready)",
                "$280K GMV in first year"
            ],
            quote: "We were going to launch with both sides simultaneously and would've failed. Strategy showed us the right sequence. Worth 10x what we paid.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600"
        }
    ];

    const quickWins = [
        {
            title: "Mobile App Pivot",
            industry: "SaaS Tool",
            icon: <Layout className="w-5 h-5 text-[#FF5F15]" />,
            wins: [
                "Strategy revealed users needed mobile-first",
                "Saved $90K by skipping desktop version",
                "Launched iOS app 5 months faster"
            ]
        },
        {
            title: "EdTech Platform",
            industry: "Education",
            icon: <Clock className="w-5 h-5 text-[#FF5F15]" />,
            wins: [
                "Prioritization cut 52 features down to 9",
                "Launched 6 months earlier",
                "User onboarding time: 12 min → 3 min"
            ]
        },
        {
            title: "Fitness Platform",
            industry: "Health & Wellness",
            icon: <TrendingUp className="w-5 h-5 text-[#FF5F15]" />,
            wins: [
                "Competitive analysis found pricing sweet spot",
                "Changed from $29/mo to $12/mo with add-ons",
                "3x higher conversion rate"
            ]
        }
    ];

    return (
        <section className="bg-black py-16 md:py-32 px-6 md:px-12 text-white relative z-30 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-zinc-900/50 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-[#FF5F15]/5 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header */}
                <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block"
                    >
                        Section 5: Previous Projects Showcase
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white"
                    >
                        Strategy In Action:<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-600">Real Projects, Real Results</span>
                    </motion.h2>
                </div>

                {/* Detailed Case Studies */}
                <div className="flex flex-col gap-24 md:gap-32 mb-40">
                    {caseStudies.map((study, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                        >

                            {/* Left: Introduction & Challenge */}
                            <div className="lg:col-span-4 space-y-8">
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-orange-500/10 text-[#FF5F15] border border-[#FF5F15]/20">
                                        {study.category} Case Study
                                    </span>
                                    <h3 className="text-3xl font-bold mb-6 text-white">{study.title}</h3>

                                    {/* Challenge Box - Glassmorphic */}
                                    <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-xl hover:shadow-orange-500/5 hover:border-white/10 transition-all duration-300">
                                        <h4 className="font-bold text-sm text-[#FF5F15] uppercase tracking-wide mb-3 flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15] animate-pulse" />
                                            Client Challenge
                                        </h4>
                                        <p className="text-lg italic text-zinc-300 leading-relaxed">"{study.challenge}"</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-4 flex items-center gap-2 text-white/90">
                                        <Clock className="w-5 h-5 text-[#FF5F15]" />
                                        Our Strategy Work
                                    </h4>
                                    <div className="space-y-4 relative pl-4 border-l border-white/10">
                                        {study.work.map((w, i) => (
                                            <div key={i} className="flex gap-4 text-sm relative">
                                                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-700" />
                                                <span className="font-bold text-white shrink-0 w-20">{w.period}:</span>
                                                <span className="text-zinc-400">{w.desc}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Middle: Deliverables & Results */}
                            <div className="lg:col-span-5 space-y-6">
                                {/* Deliverables Box - Glass */}
                                <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-white/5 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                                    <h4 className="font-bold text-lg mb-6 flex items-center gap-2 text-white">
                                        <Target className="w-5 h-5 text-[#FF5F15]" />
                                        Strategy Deliverables
                                    </h4>
                                    <ul className="space-y-3">
                                        {study.deliverables.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                                <CheckCircle2 className="w-5 h-5 text-[#FF5F15] shrink-0 mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Results Box - Premium Dark */}
                                <div className="bg-gradient-to-br from-zinc-900 to-black text-white rounded-2xl p-8 shadow-xl border border-white/10 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" />

                                    <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
                                        <TrendingUp className="w-5 h-5 text-[#FF5F15]" />
                                        Post-Strategy Results
                                    </h4>
                                    <ul className="space-y-3 relative z-10">
                                        {study.results.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-zinc-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15] mt-2 shrink-0 shadow-[0_0_8px_rgba(255,95,21,0.6)]" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Right: Quote & Visuals */}
                            <div className="lg:col-span-3 flex flex-col gap-6">
                                {/* Quote Box */}
                                <div className="bg-zinc-900/30 p-6 rounded-2xl border border-white/5">
                                    <Quote className="w-8 h-8 text-zinc-700 mb-4" />
                                    <p className="text-zinc-300 italic leading-relaxed text-sm mb-4">
                                        "{study.quote}"
                                    </p>
                                    <div className="h-0.5 w-12 bg-[#FF5F15] rounded-full opacity-50" />
                                </div>

                                {/* Visual Placeholder - Document Preview */}
                                <Link to="/portfolio" className="aspect-[3/4] block bg-zinc-900/50 rounded-2xl border border-white/5 flex flex-col items-center justify-center p-6 text-center group cursor-pointer hover:border-[#FF5F15]/50 transition-all duration-300 relative overflow-hidden">
                                    <img
                                        src={study.image}
                                        alt={study.title}
                                        className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                                    <div className="absolute bottom-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-300 group-hover:text-[#FF5F15] transition-colors z-10">
                                        View Case Study <ChevronRight className="w-3 h-3" />
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Wins Gallery */}
                <div className="bg-zinc-950/50 backdrop-blur-md rounded-[2.5rem] p-8 md:p-16 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#FF5F15]/20 to-transparent" />

                    <div className="text-center mb-16">
                        <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">Quick Wins Gallery</h3>
                        <p className="text-zinc-400">Other recent strategy projects and their immediate impact.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {quickWins.map((win, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="bg-zinc-900/40 p-8 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-zinc-900/60 transition-all duration-300 group"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-black rounded-xl border border-zinc-800 group-hover:border-[#FF5F15]/50 group-hover:shadow-[0_0_15px_rgba(255,95,21,0.15)] transition-all">
                                        {win.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg leading-tight text-white group-hover:text-[#FF5F15] transition-colors">{win.title}</h4>
                                        <span className="text-xs text-zinc-500 uppercase tracking-widest">{win.industry}</span>
                                    </div>
                                </div>
                                <ul className="space-y-4">
                                    {win.wins.map((w, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                                            <div className="w-1 h-1 rounded-full bg-zinc-600 mt-2 shrink-0 group-hover:bg-[#FF5F15] transition-colors" />
                                            {w}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
