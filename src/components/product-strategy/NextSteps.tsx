"use client";

import { ArrowRight, Calendar, CheckCircle2, MessageSquare } from "lucide-react";

export const NextSteps = () => {
    return (
        <section className="bg-white py-12 md:py-24 px-6 md:px-12 text-black relative z-30 border-t border-zinc-100">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 md:mb-16">
                    <span className="text-[#FF5F15] font-bold tracking-widest uppercase text-sm mb-4 block">Section 8: Next Steps</span>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-black tracking-tight">
                        Ready To Build The<br />
                        <span className="text-zinc-500">Right Product?</span>
                    </h2>
                </div>

                <div className="relative group">
                    {/* Decorative Blur */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

                    <div className="relative bg-zinc-50 border border-zinc-200 rounded-[2rem] p-6 md:p-12 overflow-hidden hover:bg-white transition-colors duration-300">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                            {/* Left: Content */}
                            <div className="flex-1 space-y-8">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-[#FF5F15] text-xs font-bold uppercase tracking-wider mb-4">
                                        <MessageSquare className="w-3 h-3" />
                                        Option 1
                                    </div>
                                    <h3 className="text-3xl font-bold mb-2">Free Strategy Assessment Call</h3>
                                    <p className="text-zinc-500 font-medium">(30 min)</p>
                                </div>

                                <div>
                                    <h4 className="font-bold text-sm text-zinc-400 uppercase tracking-widest mb-4">What We'll Cover</h4>
                                    <ul className="space-y-4">
                                        {[
                                            "Your product idea & current state",
                                            "Biggest strategic questions",
                                            "Whether strategy engagement makes sense",
                                            "Ballpark timeline & investment"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-lg text-zinc-700">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF5F15] shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Right: CTA */}
                            <div className="w-full md:w-auto flex flex-col items-center gap-4 shrink-0 bg-white p-8 rounded-2xl border border-zinc-100 shadow-xl shadow-zinc-200/50">
                                <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-2">
                                    <Calendar className="w-8 h-8 text-[#FF5F15]" />
                                </div>
                                <div className="text-center mb-2">
                                    <p className="font-bold text-zinc-900">Available Slots</p>
                                    <p className="text-sm text-zinc-500">Limited availability this week</p>
                                </div>
                                <button className="w-full bg-[#FF5F15] hover:bg-[#E54D05] text-white font-bold text-sm tracking-widest px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 uppercase hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20">
                                    Schedule Free Call
                                    <ArrowRight className="w-4 h-4 ml-1" />
                                </button>
                                <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
                                    <CheckCircle2 className="w-3 h-3 text-[#FF5F15]" />
                                    No commitment required
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
