import { motion } from "framer-motion";
import { Search, PenTool, Terminal, ShieldCheck, Rocket } from "lucide-react";

const steps = [
    {
        id: "01",
        title: "Discovery & Strategy",
        duration: "2 Weeks",
        icon: Search,
        desc: "We dive deep into your business logic, market gaps, and user needs to build a rock-solid foundation.",
        image: "/assets/moscow_matrix_abstract.png",
        imgLabel: "FIG 1.0 — PRIORITIZATION_MATRIX",
        tags: ["Stakeholder Interviews", "Market Analysis", "Feature Roadmap"]
    },
    {
        id: "02",
        title: "UI/UX Design",
        duration: "3-4 Weeks",
        icon: PenTool,
        desc: "We craft intuitive, high-converting interfaces that look premium and feel seamless. Every pixel has a purpose.",
        image: "/assets/design_wireframe_abstract.png",
        imgLabel: "FIG 2.0 — INTERFACE_ARCHITECTURE",
        tags: ["Wireframing", "High-Fidelity UI", "Interactive Prototypes"]
    },
    {
        id: "03",
        title: "Development",
        duration: "6-8 Weeks",
        icon: Terminal,
        desc: "We write clean, scalable code using modern stacks to ensure performance and security. Built for scale from day one.",
        image: "/assets/dev_terminal_abstract.png",
        imgLabel: "FIG 3.0 — SYSTEM_CORE",
        tags: ["React / Next.js", "Supabase Backend", "API Integration"]
    },
    {
        id: "04",
        title: "Quality Assurance",
        duration: "1-2 Weeks",
        icon: ShieldCheck,
        desc: "Rigorous QA testing to squash bugs and ensure your product handles real-world traffic without breaking.",
        image: "/assets/testing_shield_abstract.png",
        imgLabel: "FIG 4.0 — SECURITY_PROTOCOL",
        tags: ["Unit Testing", "End-to-End Tests", "Performance Audits"]
    },
    {
        id: "05",
        title: "Launch & Growth",
        duration: "1 Week",
        icon: Rocket,
        desc: "The big moment. We deploy, monitor, and optimize for a successful market entry and continuous growth.",
        image: "/assets/launch_analytics_abstract.png",
        imgLabel: "FIG 5.0 — TRAJECTORY_DATA",
        tags: ["Deployment", "Analytics Setup", "Post-Launch Support"]
    }
];

const DetailedProcessSteps = () => {
    return (
        <section className="py-32 bg-black border-t border-white/10">
            <div className="container-custom mx-auto px-6 md:px-12">
                <div className="text-center mb-24">
                    <span className="text-[#FF5F15] font-bold tracking-[0.2em] uppercase text-sm block mb-4">Deep Dive</span>
                    <h2 className="text-4xl md:text-5xl font-medium text-white">Detailed Breakdown</h2>
                </div>

                <div className="flex flex-col gap-32">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}
                        >
                            {/* Visual Card Side */}
                            <div className="w-full lg:w-1/2">
                                <div className="relative w-full bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden p-8 hover:border-[#FF5F15]/50 transition-colors duration-500 group">
                                    {/* Top Orange Accent Line */}
                                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF5F15] shadow-[0_0_15px_#FF5F15]" />

                                    <div className="flex justify-between items-start mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-[#FF5F15]/10 flex items-center justify-center text-[#FF5F15]">
                                                <step.icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-xl font-bold text-white">{step.id}</span>
                                        </div>
                                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF5F15] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#FF5F15]/20">
                                            {step.duration}
                                        </span>
                                    </div>

                                    {/* Visual Aid */}
                                    <div className="relative rounded-xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors bg-black/50 aspect-video">
                                        <img
                                            src={step.image}
                                            alt={step.title}
                                            className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 hover:scale-105 transform"
                                        />
                                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                                        <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-md border border-white/10">
                                            <span className="text-[10px] sm:text-xs font-mono text-zinc-300">{step.imgLabel}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Text Content Side */}
                            <div className="w-full lg:w-1/2 text-left">
                                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">{step.title}</h3>
                                <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                                    {step.desc}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {step.tags.map((tag, i) => (
                                        <span key={i} className="px-4 py-2 text-xs font-bold uppercase tracking-wide text-zinc-500 border border-white/10 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default DetailedProcessSteps;
