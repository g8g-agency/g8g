import React from "react";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
    return (
        <section className="py-24 bg-black text-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-6 tracking-tight text-white">
                        Let's Talk Strategy
                    </h2>
                    <p className="text-xl md:text-2xl text-zinc-400 mb-12">
                        30-minute consultation to discuss your MVP
                    </p>

                    <Button asChild size="lg" className="h-16 px-12 text-lg rounded-full bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-widest shadow-2xl hover:scale-105 transition-all duration-300">
                        <Link to="/contact">
                            Book Strategy Call
                        </Link>
                    </Button>

                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div className="flex items-center justify-center gap-2 text-zinc-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]" />
                            <span>Free, no obligation</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-zinc-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]" />
                            <span>Discuss your idea</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-zinc-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]" />
                            <span>Get timeline & pricing</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-zinc-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5F15]" />
                            <span>Understand our process</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
