"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle, Check, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "Do I really need strategy if I already know what to build?",
        shortAnswer: "Probably yes.",
        content: (
            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">Why?</h4>
                    <p className="text-zinc-600">73% of founders say the same thing. Then research reveals users want something different. Strategy protects your investment.</p>
                </div>
                <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                    <h4 className="text-sm font-bold text-[#FF5F15] uppercase tracking-widest mb-4">Ask Yourself</h4>
                    <ul className="space-y-3">
                        {[
                            "Have you interviewed 10+ target users in the last 30 days?",
                            "Can you rank your features by RICE score right now?",
                            "Do you know exactly what competitors do better than you?",
                            "Is your entire team aligned on MVP scope?"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-zinc-600 text-sm">
                                <HelpCircle className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-black font-medium italic">If any answer is "no," you need strategy.</p>
                </div>
            </div>
        )
    },
    {
        question: "Can't we just figure this out as we build?",
        shortAnswer: "You can, but it'll cost 3-5x more.",
        content: (
            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">Why?</h4>
                    <p className="text-zinc-600">Every feature built wrong costs development time, opportunity cost, and rebuild time.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-[#FF5F15]/5 p-4 rounded-xl border border-[#FF5F15]/10">
                        <h5 className="font-bold text-[#FF5F15] mb-1">Strategy Upfront</h5>
                        <p className="text-2xl font-bold text-black mb-1">$88K</p>
                        <p className="text-xs text-zinc-500">Total Cost ($28K Strat + $60K Dev)</p>
                    </div>
                    <div className="bg-zinc-100 p-4 rounded-xl border border-zinc-200">
                        <h5 className="font-bold text-zinc-500 mb-1">No Strategy</h5>
                        <p className="text-2xl font-bold text-zinc-400 mb-1">$100K+</p>
                        <p className="text-xs text-zinc-400">Build Wrong ($60K) + Rebuild ($40K)</p>
                    </div>
                </div>
                <p className="text-zinc-400 text-sm italic">Strategy is insurance against expensive mistakes.</p>
            </div>
        )
    },
    {
        question: "How is this different from a product manager?",
        shortAnswer: "Great question.",
        content: (
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h4 className="font-bold text-black flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#FF5F15] rounded-full" />
                        Our Strategy Service
                    </h4>
                    <ul className="space-y-2 text-sm text-zinc-600">
                        <li>• Intensive 5-week sprint</li>
                        <li>• Creates foundation PM executes against</li>
                        <li>• One-time engagement</li>
                        <li className="text-black font-bold">• Costs: $28K-$35K one-time</li>
                    </ul>
                    <div className="bg-[#FF5F15]/5 p-3 rounded-lg border border-[#FF5F15]/10 text-xs text-[#FF5F15]">
                        <strong>When you need us:</strong> Before hiring PM, major pivots, or limited budget.
                    </div>
                </div>
                <div className="space-y-4">
                    <h4 className="font-bold text-zinc-400 flex items-center gap-2">
                        <span className="w-2 h-2 bg-zinc-300 rounded-full" />
                        Product Manager
                    </h4>
                    <ul className="space-y-2 text-sm text-zinc-400">
                        <li>• Full-time role</li>
                        <li>• Day-to-day execution</li>
                        <li>• Ongoing backlog management</li>
                        <li>• Costs: $120K-$180K/year</li>
                    </ul>
                    <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100 text-xs text-zinc-400">
                        <strong>When you need PM:</strong> Post-launch, daily team management.
                    </div>
                </div>
            </div>
        )
    },
    {
        question: "What if we disagree with your recommendations?",
        shortAnswer: "Then we debate it (with data).",
        content: (
            <div className="space-y-6">
                <p className="text-zinc-600">Every recommendation is backed by research. If you disagree, we explore why. You make final calls; we provide informed recommendations.</p>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">What We Won't Do</h4>
                        <ul className="space-y-2">
                            {["Force our opinion", "Be offended by pushback", "Ignore your expertise"].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-zinc-500">
                                    <X className="w-3 h-3 text-zinc-300" /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-bold text-[#FF5F15] uppercase tracking-widest mb-3">What We Will Do</h4>
                        <ul className="space-y-2">
                            {["Show data behind recs", "Explain trade-offs", "Document decisions", "Flag risks we see"].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-zinc-600">
                                    <Check className="w-3 h-3 text-[#FF5F15]" /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    {
        question: "Do you work with non-technical founders?",
        shortAnswer: "Yes, that's 60% of our clients.",
        content: (
            <div className="bg-[#FF5F15]/5 p-6 rounded-xl border border-[#FF5F15]/10">
                <div className="flex gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#FF5F15]">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-black mb-1">We Speak Plain English</h4>
                        <p className="text-sm text-zinc-600">You don't need to know how to code. You need to know what problem you're solving and for whom.</p>
                    </div>
                </div>
                <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">What We Provide</h5>
                <div className="flex flex-wrap gap-2">
                    {["No Jargon", "Visual Deliverables", "Feasibility Assessment", "Cost Estimates", "Tech Recommendations"].map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs text-zinc-600 shadow-sm">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        )
    }
];

export const StrategyFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="bg-white py-24 px-6 md:px-12 text-black relative z-30 border-t border-zinc-100">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">Section 7: FAQ</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Common Questions</h2>
                    <p className="text-zinc-500">Everything you need to know about our strategy sprints.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl transition-all duration-300 border ${openIndex === index ? 'bg-zinc-50 border-zinc-200 shadow-lg shadow-orange-500/5' : 'bg-white border-zinc-200 hover:border-zinc-300'}`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-start justify-between p-6 md:p-8 text-left"
                            >
                                <div className="pr-4">
                                    <h3 className={`text-xl md:text-2xl font-bold mb-2 ${openIndex === index ? 'text-black' : 'text-zinc-700'}`}>
                                        {faq.question}
                                    </h3>
                                    <p className={`text-sm md:text-base transition-colors ${openIndex === index ? 'text-[#FF5F15]' : 'text-zinc-500'}`}>
                                        Short Answer: <span className="italic">{faq.shortAnswer}</span>
                                    </p>
                                </div>
                                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${openIndex === index ? 'bg-[#FF5F15] text-white border-[#FF5F15]' : 'bg-transparent text-zinc-400 border-zinc-200'}`}>
                                    {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 md:p-8 pt-0 border-t border-zinc-100 mt-2">
                                            {faq.content}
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
