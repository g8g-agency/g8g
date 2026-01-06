import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import TypewriterText from "@/components/TypewriterText";

const GetInTouchSection = () => {
    return (
        <section className="py-32 bg-white relative overflow-hidden">
            <div className="container-custom mx-auto text-center relative z-10 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-6xl font-medium mb-6 text-zinc-900 leading-tight">
                        <TypewriterText text="Ready to Build Your MVP?" />
                    </h2>
                    <p className="text-lg md:text-xl mb-12 text-zinc-500 max-w-2xl mx-auto">
                        Let's turn your idea into reality in just 3 weeks.
                    </p>
                    <Button asChild className="rounded-full bg-[#FF5F15] hover:bg-[#ff7a3d] text-white px-8 py-6 text-lg font-bold shadow-lg hover:shadow-xl transition-all">
                        <Link to="/contact">
                            Start Your Project
                            <ArrowRight className="ml-3 w-5 h-5" />
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default GetInTouchSection;
