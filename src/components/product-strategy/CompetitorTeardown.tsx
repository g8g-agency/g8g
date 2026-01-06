"use client";

import React from "react";
import { Check, X } from "lucide-react";

export const CompetitorTeardown = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-100 mb-12">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                    6. Competitor Teardown
                </h2>
                <h3 className="text-2xl md:text-3xl font-medium text-zinc-600 mb-4">
                    Why Choose a "Newly Born" Agency?
                </h3>
                <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
                    Leveraging lower overhead and modern agility against legacy constraints.
                </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-zinc-200 shadow-xl bg-white">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-zinc-50 border-b border-zinc-200">
                            <th className="p-6 md:p-8 text-sm font-bold text-zinc-400 uppercase tracking-widest w-1/3">Feature</th>
                            <th className="p-6 md:p-8 text-sm font-bold text-zinc-400 uppercase tracking-widest w-1/3">Legacy Agencies</th>
                            <th className="p-6 md:p-8 text-sm font-bold text-black uppercase tracking-widest w-1/3 bg-[#FF5F15]/10">Our Agency Advantage</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                        <tr>
                            <td className="p-6 md:p-8 font-semibold text-black">Project Attention</td>
                            <td className="p-6 md:p-8 text-zinc-500">
                                <div className="flex items-start gap-3">
                                    <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                    <span>Junior-level execution</span>
                                </div>
                            </td>
                            <td className="p-6 md:p-8 bg-[#FF5F15]/10">
                                <div className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#FF5F15] shrink-0 mt-0.5" />
                                    <span className="font-medium text-black">Founder-led projects</span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="p-6 md:p-8 font-semibold text-black">Pricing Model</td>
                            <td className="p-6 md:p-8 text-zinc-500">
                                <div className="flex items-start gap-3">
                                    <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                    <span>Hidden fees & high overhead</span>
                                </div>
                            </td>
                            <td className="p-6 md:p-8 bg-[#FF5F15]/10">
                                <div className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#FF5F15] shrink-0 mt-0.5" />
                                    <span className="font-medium text-black">Transparent, value-based pricing</span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="p-6 md:p-8 font-semibold text-black">Communication</td>
                            <td className="p-6 md:p-8 text-zinc-500">
                                <div className="flex items-start gap-3">
                                    <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                    <span>24–48 hour response times</span>
                                </div>
                            </td>
                            <td className="p-6 md:p-8 bg-[#FF5F15]/10">
                                <div className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#FF5F15] shrink-0 mt-0.5" />
                                    <span className="font-medium text-black">Same-day replies (4-hour SLA)</span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="p-6 md:p-8 font-semibold text-black">Technology</td>
                            <td className="p-6 md:p-8 text-zinc-500">
                                <div className="flex items-start gap-3">
                                    <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                    <span>Legacy frameworks & tech debt</span>
                                </div>
                            </td>
                            <td className="p-6 md:p-8 bg-[#FF5F15]/10">
                                <div className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#FF5F15] shrink-0 mt-0.5" />
                                    <span className="font-medium text-black">Modern AI-assisted stack</span>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
};
