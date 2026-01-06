"use client";

import { Check, X, TrendingUp, Users, DollarSign, Clock, ArrowRight } from "lucide-react";

export const WhyChooseUs = () => {
    return (
        <section className="bg-black py-12 md:py-32 px-6 md:px-12 text-white relative z-30 border-t border-white/20">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="max-w-4xl mx-auto text-center mb-20 md:mb-32">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">Section 3: Why Choose Us (The Anti-Pitch)</span>
                    <h2 className="text-4xl md:text-6xl font-medium mb-8 leading-tight text-white">
                        Most Agencies Skip Strategy<br />
                        <span className="text-zinc-500">Because It's Hard To Sell.</span>
                    </h2>
                </div>

                {/* Why We're Different Grid */}
                <div className="mb-32">
                    <div className="flex items-center justify-between mb-12 px-4">
                        <h3 className="text-3xl font-medium text-white">Why We're Different</h3>
                        <div className="h-px bg-white/10 flex-1 ml-8"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
                        {[
                            { title: "We Do The Unglamorous Work", desc: "We'll tell you to cut features, delay launch, or pivot direction if research demands it. Even if it means a smaller project for us." },
                            { title: "Data Over Opinions", desc: "Every recommendation is backed by user research, competitive analysis, or framework scoring. No \"I think...\" statements." },
                            { title: "Founder-Led Strategy", desc: "You work directly with founders who've done this 18+ times. Not junior strategists learning on your dime." },
                            { title: "Built For Developers", desc: "Our deliverables aren't abstract \"vision documents.\" They're detailed specs that developers can estimate and build from." },
                            { title: "Honest Timelines", desc: "Strategy takes 5-6 weeks. Anyone promising \"2-week strategy\" is using templates, not doing real research." },
                            { title: "Implementation Support", desc: "We don't just hand over a PDF and leave. We stay involved during development to ensure the strategy is executed correctly." }
                        ].map((item, i) => (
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

                {/* Uncomfortable Truth - MOVED HERE */}
                <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 text-left max-w-4xl mx-auto mb-24 backdrop-blur-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                        <span className="w-2 h-8 bg-[#FF5F15] rounded-full block"></span>
                        The Uncomfortable Truth:
                    </h3>
                    <p className="text-xl md:text-2xl text-zinc-300 mb-10 leading-relaxed font-light">
                        Strategy doesn't have flashy mockups. It's spreadsheets, interviews, and hard conversations. Most agencies skip straight to design because it's easier to sell "pretty screens."
                    </p>
                    <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
                        <div className="text-sm text-zinc-500">
                            <strong className="block text-white text-lg mb-2">Wrong Features</strong>
                            Pretty designs for the wrong features = waste
                        </div>
                        <div className="text-sm text-zinc-500">
                            <strong className="block text-white text-lg mb-2">Expensive Pivots</strong>
                            Building fast without direction = expensive pivots
                        </div>
                        <div className="text-sm text-zinc-500">
                            <strong className="block text-white text-lg mb-2">Zero Users</strong>
                            Skipping research = products nobody wants
                        </div>
                    </div>
                </div>

                {/* Success Metrics - REDUCED SIZE */}
                <div>
                    <div className="flex items-center justify-between mb-8 px-4">
                        <h3 className="text-2xl font-medium text-white">Success Metrics</h3>
                        <div className="h-px bg-white/10 flex-1 ml-8"></div>
                    </div>

                    {/* Row 1 Highlights - Compact */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {[
                            { label: "Launch Rate", value: "89%", desc: "vs 64% avg", icon: <TrendingUp className="w-5 h-5 text-white" /> },
                            { label: "PMF", value: "73%", desc: "< 12 months", icon: <Users className="w-5 h-5 text-white" /> },
                            { label: "Saved", value: "$68K", desc: "avoided costs", icon: <DollarSign className="w-5 h-5 text-white" /> },
                            { label: "Faster", value: "5.2mo", desc: "vs no-strategy", icon: <Clock className="w-5 h-5 text-white" /> },
                        ].map((stat, i) => (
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
                        {[
                            { label: "Capital Raised", value: "$12.8M", desc: "by strategy clients (past 18mo)" },
                            { label: "User Satisfaction", value: "78%", desc: "avg for strategy-backed products" },
                            { label: "Dev Cost Savings", value: "40%", desc: "due to clear scope & specs" },
                        ].map((stat, i) => (
                            <div key={i} className="p-6 rounded-xl border border-white/10 text-center hover:border-[#FF5F15]/50 transition-colors group cursor-default">
                                <div className="text-2xl font-bold text-white mb-2 group-hover:text-[#FF5F15] transition-colors">{stat.value}</div>
                                <div className="font-medium text-zinc-400 mb-0.5 text-sm">{stat.label}</div>
                                <div className="text-xs text-zinc-600">{stat.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
