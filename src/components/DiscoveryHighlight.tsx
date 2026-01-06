import { motion } from "framer-motion";
import { Search } from "lucide-react";

const DiscoveryHighlight = () => {
    return (
        <section className="py-24 bg-black border-t border-white/10">
            <div className="container-custom mx-auto px-6 md:px-12 flex justify-center">

                {/* Process Card Container */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full max-w-2xl bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden p-8 md:p-12 hover:border-[#FF5F15]/50 transition-colors duration-500 group"
                >
                    {/* Top Orange Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF5F15] shadow-[0_0_15px_#FF5F15]" />

                    <div className="flex flex-col gap-8">
                        {/* Header Row */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#FF5F15]/10 flex items-center justify-center text-[#FF5F15]">
                                    <Search className="w-6 h-6" />
                                </div>
                                <h3 className="text-3xl font-bold text-white">01. Discovery & Strategy</h3>
                            </div>
                            <div>
                                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FF5F15] text-white text-sm font-bold uppercase tracking-wider shadow-lg shadow-[#FF5F15]/20">
                                    2 Weeks
                                </span>
                            </div>
                        </div>

                        {/* Content Description */}
                        <p className="text-zinc-400 text-lg leading-relaxed">
                            We start by mapping your entire product landscape. Using our proprietary <strong>MoSCoW Prioritization Matrix</strong>, we brutally filter features to ensure your MVP is lean, focused, and high-impact.
                        </p>

                        {/* Visual Aid - MoSCoW Matrix */}
                        <div className="relative rounded-xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors bg-black/50">
                            <img
                                src="/assets/moscow_matrix_abstract.png"
                                alt="MoSCoW Prioritization Matrix Visual"
                                className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 hover:scale-[1.02] transform"
                            />
                            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                            {/* Floating Label */}
                            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-md border border-white/10">
                                <span className="text-xs font-mono text-zinc-300">FIG 1.0 — PRIORITIZATION_MATRIX</span>
                            </div>
                        </div>

                        {/* Footer Details */}
                        <div className="flex flex-wrap gap-3 mt-2">
                            {["Stakeholder Interviews", "Market Analysis", "Feature Roadmap"].map((tag, i) => (
                                <span key={i} className="px-3 py-1 text-xs font-bold uppercase tracking-wide text-zinc-500 border border-white/5 rounded-full bg-white/5">
                                    {tag}
                                </span>
                            ))}
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default DiscoveryHighlight;
