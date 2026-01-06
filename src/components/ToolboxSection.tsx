import { motion } from "framer-motion";
import { Figma, Code2, Slack, Trello, Database, Server, Globe, Cpu } from "lucide-react";

const tools = [
    { name: "Figma", icon: Figma, color: "hover:text-pink-500", border: "hover:border-pink-500/50" },
    { name: "React", icon: Code2, color: "hover:text-cyan-400", border: "hover:border-cyan-400/50" },
    { name: "Slack", icon: Slack, color: "hover:text-emerald-500", border: "hover:border-emerald-500/50" },
    { name: "Jira", icon: Trello, color: "hover:text-blue-500", border: "hover:border-blue-500/50" },
    { name: "Supabase", icon: Database, color: "hover:text-emerald-600", border: "hover:border-emerald-600/50" },
    { name: "Node.js", icon: Server, color: "hover:text-green-600", border: "hover:border-green-600/50" },
    { name: "Vercel", icon: Globe, color: "hover:text-black", border: "hover:border-black/50" },
    { name: "OpenAI", icon: Cpu, color: "hover:text-teal-600", border: "hover:border-teal-600/50" },
];

const ToolboxSection = () => {
    return (
        <section className="py-32 bg-white border-t border-zinc-100">
            <div className="container-custom mx-auto px-6 md:px-12 mb-16">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-medium text-black mb-4 relative inline-block">
                        Our Toolbox
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-[#FF5F15] rounded-full translate-y-2"></span>
                    </h2>
                </div>
            </div>

            {/* Full Width Grid */}
            <div className="w-full">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-200 border-y border-zinc-200">
                    {tools.map((tool, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className={`bg-white p-12 md:p-20 flex flex-col items-center justify-center gap-6 group transition-all duration-300 border border-transparent ${tool.border} hover:bg-zinc-50 hover:zIndex-10 relative`}
                        >
                            <tool.icon
                                className={`w-12 h-12 md:w-16 md:h-16 text-zinc-400 transition-colors duration-300 ${tool.color}`}
                                strokeWidth={1.5}
                            />
                            <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest group-hover:text-zinc-900 transition-colors">
                                {tool.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ToolboxSection;
