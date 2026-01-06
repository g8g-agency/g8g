import React from "react";
import { Clock, DollarSign, Rocket, Zap } from "lucide-react";

const MetricsSection = () => {
    const metrics = [
        {
            value: "3-24",
            label: "Weeks Timeline",
            desc: "Flexible delivery speeds aligned with your go-to-market goals.",
            icon: Clock,
        },
        {
            value: "$5-150K",
            label: "Investment Range",
            desc: "Optimized costs saving you 40-60% vs. traditional agencies.",
            icon: DollarSign,
        },
        {
            value: "85%+",
            label: "Launch Success",
            desc: "Our rigorous validation process ensures higher market fit rates.",
            icon: Rocket,
        },
        {
            value: "30%",
            label: "Faster Delivery",
            desc: "AI-accelerated workflows reduce coding time significantly.",
            icon: Zap,
        },
    ];

    return (
        <section className="py-20 bg-black border-y border-zinc-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {metrics.map((metric, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-6 group">
                            <div className="w-16 h-16 bg-[#FF5F15]/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <metric.icon className="w-8 h-8 text-[#FF5F15]" />
                            </div>
                            <div className="text-4xl font-semibold text-white mb-2">{metric.value}</div>
                            <div className="text-lg font-medium text-zinc-400 mb-3">{metric.label}</div>
                            <p className="text-sm text-zinc-500 leading-relaxed max-w-[200px]">{metric.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MetricsSection;
