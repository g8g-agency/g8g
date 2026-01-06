import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
    {
        id: "saas",
        label: "SAAS",
        title: "Scalable platforms for growth-focused teams",
        challenges: [
            "High churn from poor and fragmented UX",
            "Scaling product features without compromising speed",
            "Converting freemium users into paying subscribers"
        ],
        solutions: [
            "Streamlined flows to improve activation and retention",
            "Modular UX and design systems to scale features faster",
            "Clean billing and plan management UX to improve conversion"
        ],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" // Placeholder for dashboard
    },
    {
        id: "healthcare",
        label: "HEALTHCARE",
        title: "Patient-centric digital health solutions",
        challenges: [
            "Complex regulatory compliance requirements",
            "Disconnected patient data systems",
            "Poor accessibility for elderly users"
        ],
        solutions: [
            "HIPAA-compliant secure architecture",
            "Unified interoperable health records",
            "WCAG 2.1 accessible interface design"
        ],
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "edtech",
        label: "EDTECH",
        title: "Engaging learning experiences for modern students",
        challenges: [
            "Low student engagement and completion rates",
            "Difficulty tracking progress effectively",
            "Lack of personalization in learning paths"
        ],
        solutions: [
            "Gamified learning elements to boost engagement",
            "Real-time analytics and progress dashboards",
            "AI-driven adaptive learning pathways"
        ],
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: "fintech",
        label: "FINTECH",
        title: "Secure and intuitive financial products",
        challenges: [
            "Trust issues with new financial platforms",
            "Complex data verification processes",
            "Slow transaction processing times"
        ],
        solutions: [
            "Bank-grade security transparency",
            "Automated KYC and onboarding flows",
            "Optimized real-time payment infrastructure"
        ],
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
    },
    {
        id: "web3",
        label: "WEB3",
        title: "Bridging the gap to decentralized web",
        challenges: [
            "High barrier to entry for non-crypto users",
            "Complex wallet management",
            "Lack of trust in decentralized protocols"
        ],
        solutions: [
            "Frictionless non-custodial onboarding",
            "Abstracted wallet interactions",
            "Clear visual indicators of security and audits"
        ],
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop"
    }
];

const ExpertiseSection = () => {
    const [activeTab, setActiveTab] = useState("saas");

    const activeContent = industries.find(i => i.id === activeTab) || industries[0];

    return (
        <section className="bg-white text-black py-20 w-full px-4 md:px-8">
            <div className="w-full">



                {/* Content Area */}
                {/* Content Area */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

                    <div className="flex flex-col">
                        {/* Header */}
                        <div className="mb-6">
                            <p className="text-black text-sm tracking-widest uppercase mb-4 font-bold">
                                INDUSTRIES WE TRANSFORM
                            </p>
                            <h2 className="text-black text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight">
                                Our areas of expertise
                            </h2>
                        </div>

                        {/* Navigation Tabs */}
                        <div className="flex flex-wrap gap-4 md:gap-6 mb-12 border-b border-zinc-200 pb-4 overflow-x-auto no-scrollbar items-center">
                            {industries.map((industry) => (
                                <button
                                    key={industry.id}
                                    onClick={() => setActiveTab(industry.id)}
                                    className={`text-sm md:text-base font-bold tracking-widest uppercase py-3 px-8 transition-all whitespace-nowrap
                        ${activeTab === industry.id
                                            ? "bg-black text-white"
                                            : "text-zinc-500 hover:text-black bg-transparent"}
                    `}
                                >
                                    {industry.label}
                                </button>
                            ))}
                        </div>

                        {/* Left Column: Image */}
                        <motion.div
                            key={`image-${activeTab}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="bg-zinc-100 rounded-2xl overflow-hidden aspect-[4/3] shadow-lg relative group"
                        >
                            <div className="absolute top-4 left-4 flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-400" />
                                <div className="w-2 h-2 rounded-full bg-yellow-400" />
                                <div className="w-2 h-2 rounded-full bg-green-400" />
                            </div>
                            {/* Mock Browser/Dashboard Look */}
                            <div className="w-full h-full p-8 pt-12">
                                <img
                                    src={activeContent.image}
                                    alt={activeContent.title}
                                    className="w-full h-full object-cover rounded shadow-md"
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="flex flex-col justify-end h-full pt-12 md:pt-24">
                        <motion.div
                            key={`content-${activeTab}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h3 className="text-black text-4xl md:text-5xl lg:text-6xl font-medium mb-12 leading-tight">
                                {activeContent.title}
                            </h3>

                            <div className="grid md:grid-cols-2 gap-10 mb-12">
                                {/* Challenges */}
                                <div>
                                    <h4 className="text-xs font-bold text-zinc-500 tracking-widest uppercase mb-6">
                                        CHALLENGES:
                                    </h4>
                                    <ul className="space-y-6">
                                        {activeContent.challenges.map((challenge, idx) => (
                                            <li key={idx} className="flex gap-3 text-xl leading-relaxed text-zinc-800">
                                                <span className="text-[#FF5F15] text-2xl shrink-0">*</span>
                                                {challenge}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Solutions */}
                                <div>
                                    <h4 className="text-xs font-bold text-zinc-500 tracking-widest uppercase mb-6">
                                        HOW WE SOLVE THEM:
                                    </h4>
                                    <ul className="space-y-6">
                                        {activeContent.solutions.map((solution, idx) => (
                                            <li key={idx} className="flex gap-3 text-xl leading-relaxed text-zinc-800">
                                                <span className="text-[#FF5F15] text-2xl shrink-0">*</span>
                                                {solution}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <Link to="/work">
                                <button className="bg-[#FF5F15] hover:bg-[#e04e0b] text-white px-8 py-4 rounded-lg text-sm font-bold tracking-widest uppercase flex items-center gap-2 transition-colors">
                                    Explore
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </Link>

                        </motion.div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ExpertiseSection;
