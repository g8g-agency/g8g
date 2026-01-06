"use client";

import React, { useState } from "react";
import { Check, ArrowRight, PlayCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const solutions = [
    {
        id: "landing",
        title: "Landing Page MVP",
        timeline: "2-3 weeks",
        description: "Quick product validation and email signups.",
        header: "Landing Page MVP",
        whatItIs: "Test your concept before building the product. Beautiful, conversion-optimized landing pages.",
        perfectFor: ["Pre-launch validation", "Crowdfunding campaigns", "Waitlist building", "Market testing"],
        whatWeBuild: [
            "High-converting hero section",
            "Feature/benefit showcase",
            "Social proof & testimonials",
            "Email capture & automation",
            "Analytics & heatmaps",
            "A/B testing setup"
        ],
        techStack: ["Next.js", "Tailwind CSS", "Vercel", "ConvertKit", "Google Analytics"],
        quote: "\"Launched in 2 weeks. Captured 500 emails before building anything.\"",
        author: "Sarah M., Founder @ TaskFlow",
        deliverables: ["Fully responsive landing page", "Email automation setup", "Analytics dashboard", "A/B testing variants"],
        color: "bg-blue-500",
    },
    {
        id: "community",
        title: "Creator & Community",
        timeline: "8-12 weeks",
        description: "Social platforms and content communities.",
        whatItIs: "Platforms for creators to build audiences, sell content, and engage communities.",
        perfectFor: ["Creator monetization", "Membership communities", "Course platforms", "Fan clubs"],
        whatWeBuild: [
            "User profiles & auth",
            "Content feed & CMS",
            "Payment & subscriptions",
            "Community forums/chat",
            "Creator dashboards",
            "Mobile-responsive UI"
        ],
        techStack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS S3"],
        quote: "\"150 creators onboarded in month 1. $12K MRR by month 3.\"",
        author: "Alex T., Founder @ CreatorHub",
        deliverables: ["Full creator platform", "Payment setup", "Admin dashboard", "Analytics integration"],
        color: "bg-purple-500",
    },
    {
        id: "ai",
        title: "AI/LLM Tools",
        timeline: "10-14 weeks",
        description: "AI-powered SaaS and automation tools.",
        whatItIs: "AI-powered applications that leverage GPT, Claude, or custom models to solve specific problems.",
        perfectFor: ["AI writing assistants", "Document analysis", "Chatbots & Agents", "Content generation"],
        whatWeBuild: [
            "AI model integration",
            "Prompt engineering",
            "User input workflows",
            "Result caching",
            "Usage tracking/limits",
            "Payment credits system"
        ],
        techStack: ["Next.js", "Python Backend", "OpenAI/Anthropic", "Vector DB", "Redis"],
        quote: "\"Processed 10K documents in first month. Users love the accuracy.\"",
        author: "David K., Founder @ DocuAI",
        deliverables: ["AI application", "Prompt engineering", "Usage dashboard", "API cost tracking"],
        color: "bg-indigo-500",
    },
    {
        id: "saas",
        title: "SaaS Product",
        timeline: "12-16 weeks",
        description: "Subscription-based software businesses.",
        whatItIs: "Full-featured SaaS applications with multi-tenancy, subscriptions, and team collaboration.",
        perfectFor: ["B2B platforms", "Team collaboration", "Project management", "CRM & Sales tools"],
        whatWeBuild: [
            "Multi-tenant architecture",
            "Team/Workspace management",
            "Role-based permissions",
            "Subscription billing",
            "Dashboard & analytics",
            "Onboarding flows"
        ],
        techStack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "SendGrid"],
        quote: "\"Landed first enterprise client at week 16. Now at $80K MRR.\"",
        author: "Jennifer L., CEO @ FlowMetrics",
        deliverables: ["Full SaaS app", "Admin dashboard", "Subscription management", "User onboarding"],
        color: "bg-orange-500",
    },
    {
        id: "workflow",
        title: "Workflow Products",
        timeline: "10-14 weeks",
        description: "B2B automation and productivity tools.",
        whatItIs: "Tools that automate repetitive tasks, connect apps, and streamline business processes.",
        perfectFor: ["Automation platforms", "Integration tools", "No-code builders", "Approval systems"],
        whatWeBuild: [
            "Visual workflow builder",
            "Trigger & action engine",
            "3rd party integrations",
            "Conditional logic",
            "Execution logs",
            "Error handling"
        ],
        techStack: ["React Flow", "Node.js Queues", "Redis", "PostgreSQL"],
        quote: "\"What took 3 hours now takes 10 minutes. Clients love it.\"",
        author: "Marcus R., Founder @ ClientFlow",
        deliverables: ["Visual builder", "Integrations", "Execution monitoring", "Template library"],
        color: "bg-green-500",
    },
    {
        id: "internal",
        title: "Internal Tools",
        timeline: "6-10 weeks",
        description: "Business operations and team efficiency.",
        whatItIs: "Custom dashboards, admin panels, and internal systems for operational efficiency.",
        perfectFor: ["Custom CRM", "Inventory management", "Ops dashboards", "Data entry tools"],
        whatWeBuild: [
            "CRUD interfaces",
            "Advanced filtering",
            "Bulk operations",
            "Role-based access",
            "Audit logs",
            "Data export/import"
        ],
        techStack: ["Next.js", "TanStack Table", "Prisma", "PostgreSQL"],
        quote: "\"Replaced 3 different tools. Built in 8 weeks for less than annual SaaS costs.\"",
        author: "Rachel P., Operations Director",
        deliverables: ["Custom admin system", "Role management", "Reporting tools", "Data importers"],
        color: "bg-slate-500",
    },
];

const SolutionsGrid = () => {
    const [activeSolution, setActiveSolution] = useState(solutions[0]);

    return (
        <section id="solutions" className="py-24 bg-white border-t border-zinc-200">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">
                        Our Expertise
                    </span>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6 text-black">
                        Six Specialized <span className="text-zinc-400">MVP Models</span>
                    </h2>
                    <p className="text-lg text-zinc-500">
                        Choose the model that fits your business goals.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column: Solution List */}
                    <div className="lg:col-span-4 flex flex-col">
                        {solutions.map((solution) => (
                            <motion.div
                                key={solution.id}
                                onClick={() => setActiveSolution(solution)}
                                className={`p-6 cursor-pointer transition-all duration-300 border-l-2 relative group ${activeSolution.id === solution.id
                                    ? "border-[#FF5F15] bg-zinc-50"
                                    : "border-transparent hover:border-zinc-300 hover:bg-zinc-50/50"
                                    }`}
                            >
                                <h3 className={`text-xl font-bold mb-1 transition-colors ${activeSolution.id === solution.id ? "text-black" : "text-zinc-500 group-hover:text-black"
                                    }`}>
                                    {solution.title}
                                </h3>
                                <p className="text-sm text-zinc-400 line-clamp-1">
                                    {solution.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right Column: Preview Panel (Sticky) */}
                    <div className="lg:col-span-8 lg:sticky lg:top-32">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeSolution.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-none md:rounded-3xl border border-zinc-200 overflow-hidden"
                            >
                                <div className="p-6 md:p-12">

                                    {/* Top Header */}
                                    <div className="mb-8">
                                        <div className="text-sm text-[#FF5F15] font-bold uppercase tracking-widest mb-4">
                                            {activeSolution.timeline}
                                        </div>
                                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium text-black mb-6 leading-tight">
                                            {activeSolution.whatItIs}
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {activeSolution.perfectFor.map((item, i) => (
                                                <span key={i} className="px-3 py-1 bg-zinc-100 text-zinc-600 text-xs font-medium uppercase tracking-wider">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Visual Video Placeholder */}
                                    <div className="aspect-video bg-zinc-100 mb-10 relative group cursor-pointer overflow-hidden">
                                        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <PlayCircle className="w-16 h-16 text-zinc-400 group-hover:text-[#FF5F15] transition-colors duration-300" />
                                        </div>
                                        <p className="absolute bottom-4 left-4 z-20 text-xs font-bold text-zinc-500 uppercase tracking-widest">Watch Demo</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-10">
                                        {/* What We Build */}
                                        <div>
                                            <h4 className="text-sm font-bold text-black uppercase tracking-widest mb-6 border-b border-zinc-100 pb-2">
                                                What We Build
                                            </h4>
                                            <ul className="space-y-4">
                                                {activeSolution.whatWeBuild.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-zinc-600 text-sm">
                                                        <Check className="w-4 h-4 text-[#FF5F15] shrink-0 mt-0.5" />
                                                        <span className="leading-snug">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Tech Stack */}
                                        <div>
                                            <h4 className="text-sm font-bold text-black uppercase tracking-widest mb-6 border-b border-zinc-100 pb-2">
                                                Tech Stack
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {activeSolution.techStack.map((item, i) => (
                                                    <span key={i} className="px-3 py-1.5 border border-zinc-200 text-zinc-600 text-xs font-medium">
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="mt-10">
                                                <h4 className="text-sm font-bold text-black uppercase tracking-widest mb-6 border-b border-zinc-100 pb-2">
                                                    Deliverables
                                                </h4>
                                                <div className="space-y-2">
                                                    {activeSolution.deliverables.slice(0, 3).map((item, i) => ( // Show top 3
                                                        <div key={i} className="text-zinc-600 text-xs font-medium flex gap-2">
                                                            <div className="w-1 h-1 bg-zinc-300 rounded-full mt-1.5" />
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quote Box */}
                                    <div className="bg-zinc-50 p-6 md:p-8 border-l-4 border-[#FF5F15] mb-10">
                                        <p className="text-lg md:text-xl text-zinc-800 italic mb-4 font-serif">
                                            {activeSolution.quote}
                                        </p>
                                        <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                                            {activeSolution.author}
                                        </div>
                                    </div>

                                    {/* Action Footer */}
                                    <div>
                                        <Button className="w-full h-16 text-lg bg-black text-white hover:bg-zinc-800 font-bold uppercase tracking-widest group rounded-none" size="lg">
                                            Start Project
                                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform text-[#FF5F15]" />
                                        </Button>
                                    </div>

                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SolutionsGrid;
