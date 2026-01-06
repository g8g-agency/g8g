"use client";

import React from "react";

export const UserFlows = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-100 bg-zinc-50/50">
            <div className="mb-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                    4. User Flows & Visual Journeys
                </h2>
                <h3 className="text-2xl md:text-3xl font-medium text-zinc-600 mb-4">
                    Designing for Conversion, Not Just Aesthetics
                </h3>
                <p className="text-xl text-zinc-500 max-w-3xl mx-auto">
                    Strategizing every click to reduce user onboarding time by half.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Discovery */}
                <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" x2="16.65" y1="21" y2="16.65" /></svg>
                    </div>
                    <h4 className="text-xl font-bold text-black mb-3">Discovery & Research</h4>
                    <p className="text-sm font-semibold text-purple-600 mb-4 uppercase tracking-wide">10% of Timeline</p>
                    <p className="text-zinc-600 leading-relaxed">
                        We start with requirements gathering and technical architecture planning to avoid surprises.
                    </p>
                </div>

                {/* Prototyping */}
                <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-pink-100 to-transparent -mr-10 -mt-10 rounded-full"></div>
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-6 text-pink-600 relative z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                    </div>
                    <h4 className="text-xl font-bold text-black mb-3">Visual Prototyping</h4>
                    <p className="text-sm font-semibold text-pink-600 mb-4 uppercase tracking-wide">30% of Timeline</p>
                    <p className="text-zinc-600 leading-relaxed">
                        We build high-fidelity designs and design systems in Figma to ensure a "Mobile-First" experience.
                    </p>
                </div>

                {/* Feedback */}
                <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                    </div>
                    <h4 className="text-xl font-bold text-black mb-3">Continuous Feedback</h4>
                    <p className="text-sm font-semibold text-emerald-600 mb-4 uppercase tracking-wide">Iterative Cycles</p>
                    <p className="text-zinc-600 leading-relaxed">
                        Our process includes 2–3 dedicated client feedback rounds to align the journey with your business goals.
                    </p>
                </div>
            </div>
        </section>
    );
};
