import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "Do you build MVPs for equity or fixed cost?",
        answer: "We primarily work on a fixed-cost basis to ensure clear deliverables and timelines. However, for select high-potential startups backed by reputable VCs, we are open to discussing hybrid equity/cash models."
    },
    {
        question: "How long does the entire process take?",
        answer: "Our typical engagement for a full MVP (Discovery to Launch) ranges from 8 to 12 weeks. We move fast, using 2-week sprints to maintain momentum and transparency throughout the build."
    },
    {
        question: "What happens after the product is launched?",
        answer: "We don't just hand over the keys and run. We offer post-launch support packages to handle bug fixes, server monitoring, and iterative feature updates based on early user feedback."
    },
    {
        question: "Do I own the code?",
        answer: "100%. Upon final payment, full intellectual property rights and code ownership are transferred to you. We provide a clean codebase that your future in-house team can easily pick up."
    }
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-32 bg-black border-t border-white/10">
            <div className="container-custom mx-auto px-6 md:px-12 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Common Questions</h2>
                    <p className="text-zinc-400 text-lg">Everything you need to know about how we work.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className={`group border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${openIndex === index
                                    ? "border-[#FF5F15] bg-zinc-900/30 shadow-[0_0_15px_rgba(255,95,21,0.15)]"
                                    : "border-white/10 bg-zinc-900/10 hover:border-white/20"
                                }`}
                        >
                            <div className="p-6 md:p-8 flex justify-between items-center gap-6">
                                <h3 className={`text-xl font-medium transition-colors ${openIndex === index ? "text-white" : "text-zinc-300 group-hover:text-white"
                                    }`}>
                                    {faq.question}
                                </h3>
                                <div className={`p-2 rounded-full transition-colors ${openIndex === index ? "bg-[#FF5F15]/10 text-[#FF5F15]" : "bg-white/5 text-zinc-500 group-hover:text-[#FF5F15] group-hover:bg-[#FF5F15]/5"
                                    }`}>
                                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                </div>
                            </div>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 md:px-8 pb-8 text-zinc-400 leading-relaxed border-t border-white/5 pt-6 mt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
