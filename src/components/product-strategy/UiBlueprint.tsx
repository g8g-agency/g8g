"use client";

import React from "react";

export const UiBlueprint = () => {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-100">
            <div className="flex flex-col md:flex-row gap-16 items-start">
                <div className="w-full md:w-1/3 sticky top-32">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                        5. UI Blueprint
                    </h2>
                    <h3 className="text-2xl font-medium text-zinc-600 mb-6">
                        A Tech Stack Built for 2025 and Beyond
                    </h3>
                    <p className="text-lg text-zinc-500 mb-8">
                        High-performance architecture that scales with your user base.
                    </p>
                    <div className="inline-flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-zinc-300"></div>
                        <div className="w-3 h-3 rounded-full bg-zinc-400"></div>
                        <div className="w-3 h-3 rounded-full bg-zinc-500"></div>
                    </div>
                </div>

                <div className="w-full md:w-2/3 grid gap-6">
                    {/* Frontend */}
                    <div className="group p-8 rounded-3xl bg-zinc-900 text-white transition-all hover:scale-[1.01] hover:shadow-xl">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-2xl font-bold">The Frontend Blueprint</h4>
                            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono">React / Next.js</span>
                        </div>
                        <p className="text-zinc-400 leading-relaxed text-lg">
                            Utilizing Next.js 14, Tailwind CSS, and shadcn/ui for performant, modern interfaces that feel instantaneous.
                        </p>
                    </div>

                    {/* Backend */}
                    <div className="group p-8 rounded-3xl bg-zinc-50 border-2 border-zinc-200 transition-all hover:border-black/10">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-2xl font-bold text-black">The Backend Backbone</h4>
                            <span className="px-3 py-1 bg-zinc-200 rounded-full text-xs font-mono text-zinc-600">Node / Postgres</span>
                        </div>
                        <p className="text-zinc-600 leading-relaxed text-lg">
                            Type-safe development with Node.js and PostgreSQL, ensuring a secure and scalable data environment.
                        </p>
                    </div>

                    {/* Quality */}
                    <div className="group p-8 rounded-3xl bg-[#FF5F15] text-white shadow-lg transition-all hover:scale-[1.01]">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-2xl font-bold">Quality Standards</h4>
                            <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-mono">100/100 Lighthouse</span>
                        </div>
                        <p className="text-orange-100 leading-relaxed text-lg">
                            Every blueprint includes a mandatory security audit, accessibility check (WCAG AA), and performance optimization (page speed &lt;3s).
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
