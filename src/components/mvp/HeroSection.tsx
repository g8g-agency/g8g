import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="min-h-screen flex items-start bg-black pt-40 pb-20 md:pt-48 overflow-hidden">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                    {/* LEFT: TEXT */}
                    <div className="max-w-3xl">
                        <span className="font-mono text-xs sm:text-sm font-medium tracking-widest uppercase text-white/60 mb-6 block text-left">
                            Product Development Partner
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter leading-tight mb-8 text-white text-left">
                            From Concept to<br />
                            Market-Ready MVP
                        </h1>

                        <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed mb-8 text-left">
                            We engineer Creator Products, Community Platforms, and AI/LLM Tools. From abstract idea to deployed reality using precision metrics.
                        </p>

                        {/* Buttons Row */}
                        <div className="hero-buttons justify-start flex flex-col sm:flex-row gap-4 sm:gap-6 text-left">
                            <Link to="/contact">
                                <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#FF5F15] text-white text-sm font-bold uppercase tracking-widest transition-all hover:bg-[#FF5F15]/90 hover:shadow-lg hover:scale-[1.02] flex items-center justify-center gap-2">
                                    Get Started
                                </button>
                            </Link>
                            <a href="#solutions">
                                <button className="w-full sm:w-auto px-6 py-3 rounded-full border border-white/5 bg-[#1C1C1E] text-white text-sm font-bold uppercase tracking-widest transition-all hover:bg-[#2C2C2E] hover:scale-[1.02] flex items-center justify-center gap-2">
                                    Our Services
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT: VISUAL */}
                    <div className="flex justify-center lg:justify-end w-full">
                        {/* Visual removed */}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;
