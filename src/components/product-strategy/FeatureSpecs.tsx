"use client";

import React from "react";

export const FeatureSpecs = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-100">
            <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                    3. Feature Specs
                </h2>
                <h3 className="text-2xl md:text-3xl font-medium text-zinc-600 mb-4">
                    Precision Engineering for Every Growth Stage
                </h3>
                <p className="text-xl text-zinc-500 max-w-3xl">
                    From Lean MVPs to Enterprise Digital Transformations.
                </p>
            </div>

            <div className="relative">
                {/* Timeline Connector Line */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200 -translate-x-1/2"></div>

                <div className="space-y-12">
                    {/* Phase 1 */}
                    <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
                        <div className="w-full md:w-1/2 md:text-right">
                            <h4 className="text-2xl font-bold text-black mb-2">Phase 1: Market Validation & MVP</h4>
                            <span className="inline-block px-3 py-1 bg-orange-100 text-[#FF5F15] rounded-full text-xs font-bold uppercase tracking-wider mb-4">3–6 Months</span>
                            <p className="text-zinc-600 mb-6 leading-relaxed">
                                We prioritize the "Must-Haves"—core features and basic UI—to get you to market quickly and validate assumptions.
                            </p>
                        </div>

                        <div className="w-8 h-8 rounded-full bg-black border-4 border-white shadow-lg z-10 relative shrink-0 hidden md:block"></div>

                        <div className="w-full md:w-1/2">
                            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                                <h5 className="font-semibold text-black mb-3 text-sm uppercase tracking-wide">Key Deliverables</h5>
                                <ul className="space-y-2 text-zinc-600">
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]"></div>
                                        Product roadmap & strategy
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]"></div>
                                        User personas & flow map
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]"></div>
                                        Functional MVP ($30k – $80k)
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Phase 2 */}
                    <div className="flex flex-col md:flex-row-reverse gap-8 md:gap-16 items-center">
                        <div className="w-full md:w-1/2 md:text-left">
                            <h4 className="text-2xl font-bold text-black mb-2">Phase 2: Full Product Launch</h4>
                            <span className="inline-block px-3 py-1 bg-black text-white rounded-full text-xs font-bold uppercase tracking-wider mb-4">Scale & Growth</span>
                            <p className="text-zinc-600 mb-6 leading-relaxed">
                                Expanding into full frontend and backend development, robust QA testing, and complex API integrations for scale.
                            </p>
                        </div>

                        <div className="w-8 h-8 rounded-full bg-white border-4 border-black shadow-lg z-10 relative shrink-0 hidden md:block"></div>

                        <div className="w-full md:w-1/2">
                            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                                <h5 className="font-semibold text-black mb-3 text-sm uppercase tracking-wide">Key Deliverables</h5>
                                <ul className="space-y-2 text-zinc-600">
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                        Complete feature set implementation
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                        Enterprise-grade QA testing
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                        6 months ongoing support stability
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
