"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Clock, Archive } from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

const featuredCaseStudies = [
    {
        title: "FinTech SaaS",
        client: "ExpenseFlow (Anonymous)",
        type: "SaaS Product MVP",
        timeline: "14 weeks",
        investment: "$65,000",
        // bgClass removed/ignored in favor of uniform black
        challenge: "Early-stage startup needed expense management SaaS for SMBs. Competitors were too complex and expensive. Had 6 months of runway. Needed to validate and gain traction fast.",
        approach: [
            { stage: "Week 1-2: Strategy", text: "Interviewed 25 target users. Defined '5-minute setup' differentiator. Prioritized 8 core features." },
            { stage: "Week 2-4: Design", text: "Mobile-first design. 3-step onboarding. OCR receipt scanning focus." },
            { stage: "Week 4-14: Dev", text: "Built expense flow, approval workflow, Stripe billing, and responsive web app." }
        ],
        features: [
            "User authentication (SSO)",
            "Expense submission + OCR",
            "Approval workflow",
            "Company billing",
            "Mobile-responsive",
            "Export to CSV/Excel"
        ],
        results: [
            { metric: "120", label: "Paying Companies (Month 3)" },
            { metric: "$18K", label: "MRR (Month 3)" },
            { metric: "4.7/5", label: "User Satisfaction" },
            { metric: "$50K", label: "MRR (Month 6)" }
        ],
        quote: "They understood our urgency. Instead of building everything, they helped us focus on what would validate our core hypothesis. We had paying customers in week 15.",
        author: "Founder, ExpenseFlow"
    },
    {
        title: "AI Content Tool",
        client: "ContentGenius AI",
        type: "AI/LLM Tool MVP",
        timeline: "11 weeks",
        investment: "$48,000",
        challenge: "Marketing agency wanted internal tool to speed up client content creation. Decided to productize it as SaaS. Needed MVP fast to test market demand.",
        approach: [
            { stage: "Week 1-2: Strategy", text: "Prompt engineering workshops. Model selection (GPT-4). Pricing model design." },
            { stage: "Week 2-4: Design", text: "Simple input interface. Real-time preview. Template library." },
            { stage: "Week 4-11: Dev", text: "GPT-4 integration. Credit system. Stripe billing. Export functionality." }
        ],
        features: [
            "Multi-step brief generation",
            "8 content types",
            "AI research from URLs",
            "Credit-based pricing",
            "Save & organize briefs",
            "Export to Docs/PDF"
        ],
        results: [
            { metric: "250", label: "Signups (Month 1)" },
            { metric: "$12K", label: "MRR (Month 4)" },
            { metric: "0.08", label: "Avg Cost / Brief" },
            { metric: "99.2%", label: "Success Rate" }
        ],
        quote: "We were nervous about AI costs. They engineered prompts that deliver great outputs while keeping costs low. Our users think we have a team of writers.",
        author: "Co-Founder, ContentGenius AI"
    },
    {
        title: "Community Platform",
        client: "FitnessTribe",
        type: "Creator & Community Product",
        timeline: "10 weeks",
        investment: "$42,000",
        challenge: "Fitness coach with 50K followers wanted branded community. Third-party tools were too generic. Needed custom platform for higher engagement.",
        approach: [
            { stage: "Strategy", text: "Custom platform vs Generic tools. Content + Coaching mix." },
            { stage: "Features", text: "Tiered memberships, video library, feed, DM, leaderboards." },
            { stage: "Launch", text: "Migrated 200 members. Soft launch beta group." }
        ],
        features: [
            "Tiered memberships",
            "Video content library",
            "Community feed",
            "Direct messaging",
            "Weekly challenges",
            "Stripe subscriptions"
        ],
        results: [
            { metric: "580", label: "Members (Month 3)" },
            { metric: "$14K", label: "MRR (Month 3)" },
            { metric: "70%", label: "Engagement Rate" },
            { metric: "0%", label: "Platform Fees" }
        ],
        quote: "Circle felt like everyone else's community. This feels like MY brand. Members love it and engagement tripled. Best business decision I made.",
        author: "Founder, FitnessTribe"
    }
];

const miniCaseStudies = [
    { title: "Internal CRM Tool", company: "Marketing Agency", timeline: "7 weeks | $28K", result: "Replaced 3 SaaS tools, saved $18K/year" },
    { title: "Workflow Automation", company: "E-commerce Brand", timeline: "9 weeks | $38K", result: "Reduced order processing time 80%" },
    { title: "Landing Page MVP", company: "Crypto Startup", timeline: "2 weeks | $8K", result: "2,000 waitlist signups, validated market" },
    { title: "SaaS Dashboard", company: "Analytics Startup", timeline: "13 weeks | $72K", result: "$100K seed raised based on MVP" }
];

const SuccessStories = () => {
    return (
        <section id="case-studies" className="pt-16 md:pt-32 pb-0 bg-black text-white">

            {/* Main Header */}
            <div className="container mx-auto px-6 md:px-12 mb-20 text-center">
                <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">
                    CASE STUDIES
                </span>
                <h2 className="text-4xl md:text-6xl font-medium mb-6 leading-tight text-white">
                    <TypewriterText text="MVPs We've Launched" />
                </h2>
                <p className="text-xl text-zinc-400">
                    Real products. Real results. Real fast.
                </p>
            </div>

            {/* Featured Case Studies */}
            <div className="flex flex-col">
                {featuredCaseStudies.map((study, idx) => (
                    // Uniform black background for all
                    <div key={idx} className="py-12 md:py-28 border-t border-white/10 bg-black">
                        <div className="container mx-auto px-6 md:px-12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="flex flex-col lg:flex-row gap-12 lg:gap-20"
                            >
                                {/* Left Content */}
                                <div className="lg:w-1/2">
                                    <div className="flex items-center gap-4 text-sm font-bold text-zinc-500 mb-6 uppercase tracking-wider">
                                        <span>{study.client}</span>
                                        <span className="w-1 h-1 bg-zinc-600 rounded-full" />
                                        <span>{study.timeline}</span>
                                    </div>

                                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                                        {study.title}
                                    </h3>

                                    <div className="mb-10 p-6 bg-white/5 rounded-2xl border border-white/10">
                                        <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5 text-[#FF5F15]" /> The Challenge
                                        </h4>
                                        <p className="text-zinc-400 leading-relaxed">
                                            {study.challenge}
                                        </p>
                                    </div>

                                    <div className="mb-10">
                                        <h4 className="font-bold text-white mb-6 text-lg">Key Features</h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {study.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-3 text-zinc-400">
                                                    <CheckCircle2 className="w-5 h-5 text-[#FF5F15] shrink-0" />
                                                    <span className="text-base">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <blockquote className="border-l-4 border-[#FF5F15] pl-6 italic text-zinc-400 text-lg">
                                        "{study.quote}"
                                        <footer className="text-white font-bold not-italic mt-3 text-base">
                                            — {study.author}
                                        </footer>
                                    </blockquote>
                                </div>

                                {/* Right Content (Results & Approach) */}
                                <div className="lg:w-1/2 flex flex-col justify-between">
                                    {/* Results Grid */}
                                    <div className="grid grid-cols-2 gap-4 mb-12">
                                        {study.results.map((res, i) => (
                                            <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-sm text-center hover:bg-white/10 transition-colors">
                                                <div className="text-3xl md:text-4xl font-bold text-[#FF5F15] mb-2">
                                                    {res.metric}
                                                </div>
                                                <div className="text-sm font-medium text-zinc-400 uppercase tracking-wide">
                                                    {res.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Approach Steps */}
                                    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 shadow-sm">
                                        <h4 className="font-bold text-white mb-6 flex items-center gap-2">
                                            <Clock className="w-5 h-5 text-zinc-400" /> Our Approach
                                        </h4>
                                        <div className="space-y-6">
                                            {study.approach.map((step, i) => (
                                                <div key={i} className="relative pl-8 border-l-2 border-white/10 last:border-0 pb-1">
                                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-800 border-2 border-zinc-600" />
                                                    <h5 className="font-bold text-white text-sm mb-1">{step.stage}</h5>
                                                    <p className="text-zinc-400 text-sm leading-relaxed">{step.text}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mini Case Studies Grid */}
            <div className="py-24 bg-black border-t border-white/10">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {miniCaseStudies.map((mini, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#FF5F15]/50 hover:bg-white/10 transition-all duration-300"
                            >
                                <div className="flex items-center gap-2 mb-4 text-[#FF5F15]">
                                    <Archive className="w-5 h-5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Mini Case Study</span>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-1">{mini.title}</h4>
                                <p className="text-sm text-zinc-500 mb-4">{mini.company}</p>

                                <div className="space-y-2 pt-4 border-t border-white/10">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-400">Timeline</span>
                                        <span className="text-white font-medium">{mini.timeline.split('|')[0].trim()}</span>
                                    </div>
                                    <div className="mt-2 text-sm text-zinc-400 leading-snug">
                                        <span className="font-bold text-green-500">Result: </span>
                                        {mini.result}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default SuccessStories;
