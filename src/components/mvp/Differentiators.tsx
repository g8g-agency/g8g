import React from "react";
import { CheckCircle, ShieldCheck, RefreshCw, Percent } from "lucide-react";

const Differentiators = () => {
    return (
        <section className="py-24 bg-black text-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    {/* Left Content */}
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-medium mb-8 leading-tight tracking-tight">
                            Built by Founders,<br />
                            <span className="text-[#FF5F15]">For Founders.</span>
                        </h2>
                        <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
                            We bridge the gap between expensive enterprise agencies and unreliable freelancers. Our specialized MVP process is designed to mitigate risk and maximize speed.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { icon: ShieldCheck, title: "Modern Tech Stack", desc: "Next.js, React, Node, & AI integration purely." },
                                { icon: CheckCircle, title: "Founder-Led Access", desc: "Direct line to leadership throughout the build." },
                                { icon: RefreshCw, title: "2 Revision Rounds", desc: "Included in every sprint to ensure alignment." },
                                { icon: Percent, title: "Cost Efficiency", desc: "20-40% below market rates via specialized workflows." },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="shrink-0 mt-1">
                                        <item.icon className="w-6 h-6 text-[#FF5F15]" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-lg mb-1 text-white">{item.title}</h4>
                                        <p className="text-sm text-zinc-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Stats Grid */}
                    <div className="lg:w-1/2 w-full">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between aspect-square hover:border-[#FF5F15]/50 transition-colors">
                                <div className="text-5xl font-medium text-white">50+</div>
                                <div className="text-zinc-500 font-medium">MVPs Successfully<br />Launched</div>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between aspect-square translate-y-8 hover:border-[#FF5F15]/50 transition-colors">
                                <div className="text-5xl font-medium text-[#FF5F15]">$10M+</div>
                                <div className="text-zinc-500 font-medium">Client Funding<br />Raised</div>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between aspect-square -translate-y-8 hover:border-[#FF5F15]/50 transition-colors">
                                <div className="text-5xl font-medium text-white">30%</div>
                                <div className="text-zinc-500 font-medium">Faster Delivery<br />vs Average</div>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col justify-between aspect-square hover:border-[#FF5F15]/50 transition-colors">
                                <div className="text-5xl font-medium text-white">4.9/5</div>
                                <div className="text-zinc-500 font-medium">Average Client<br />Rating</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Differentiators;
