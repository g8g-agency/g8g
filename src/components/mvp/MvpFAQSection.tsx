"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

const faqs = [
    {
        question: "How do you deliver MVPs so fast?",
        answer: "Modern tech stack (Next.js, React), component libraries, AI-assisted development, and parallel design + dev workflow. We also ruthlessly prioritize features—building 8 features well beats building 30 poorly."
    },
    {
        question: "Will the code be scalable or will I need to rebuild?",
        answer: "Production-grade from day one. Our MVPs are built to scale from 100 to 100K users without major rewrites. Clean architecture, proper documentation, and scalable infrastructure."
    },
    {
        question: "What if I want to add features after launch?",
        answer: "We offer post-launch support packages. Most clients do 2-3 optimization sprints in months 2-4 based on user feedback. We build your roadmap during strategy phase."
    },
    {
        question: "Do I own the code and design files?",
        answer: "100%. Complete source code, design files, and all assets are yours. No ongoing licensing fees. We can provide ongoing support if you want, but you're never locked in."
    },
    {
        question: "What if my MVP idea changes during development?",
        answer: "Small changes are included. Major scope changes follow our change order process (we assess impact and adjust timeline/cost). We protect both parties with clear SOW."
    },
    {
        question: "Can you help with strategy if I'm not sure what features to build?",
        answer: "Absolutely. Our Product Strategy service ($12K-$25K) comes before MVP development. We validate your idea, prioritize features, and create a clear roadmap. Many clients do this first."
    },
    {
        question: "What tech stack do you use?",
        answer: "Modern, proven technologies: Next.js, React, Node.js, PostgreSQL, Tailwind CSS. We choose based on your specific needs but default to tools that are scalable, well-documented, and easy to hire for."
    },
    {
        question: "Do you provide ongoing maintenance?",
        answer: "Post-launch support is included for 2-4 weeks (depending on package). After that, we offer monthly retainers starting at $3K/month for ongoing support, feature additions, and optimization."
    },
    {
        question: "Can you integrate with existing systems?",
        answer: "Yes. API integrations are part of most MVPs. We've integrated with Stripe, Salesforce, HubSpot, Google Workspace, Slack, and hundreds of other tools."
    }
];

const MvpFAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 md:py-32 bg-zinc-50 border-t border-zinc-200">
            <div className="container mx-auto px-6 md:px-12 max-w-5xl">

                {/* Header */}
                <div className="mb-20 text-center">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">
                        FAQ
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-6 leading-tight text-zinc-900">
                        <TypewriterText text="Common Questions" />
                    </h2>
                    <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
                        Everything you need to know about our process, deliverables, and guarantees.
                    </p>
                </div>

                {/* FAQ List */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`border border-zinc-200 rounded-2xl bg-white transition-all duration-300 ${openIndex === index ? "border-zinc-300 shadow-sm" : "hover:border-zinc-300"
                                }`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
                            >
                                <span className={`text-lg md:text-xl font-bold transition-colors ${openIndex === index ? "text-[#FF5F15]" : "text-zinc-900"
                                    }`}>
                                    {faq.question}
                                </span>
                                <span className={`ml-6 flex-shrink-0 p-2 rounded-full transition-colors ${openIndex === index ? "bg-[#FF5F15]/10 text-[#FF5F15]" : "bg-zinc-100 text-zinc-500"
                                    }`}>
                                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 md:px-8 pb-8 text-zinc-600 text-lg leading-relaxed border-t border-zinc-50 pt-6">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default MvpFAQSection;
