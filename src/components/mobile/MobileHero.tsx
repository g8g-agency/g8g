import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";


const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

const staggerItem: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            damping: 20,
            stiffness: 100
        }
    }
};

export default function MobileHero() {
    return (
        <section className="relative h-[90dvh] w-full flex flex-col justify-center items-center px-6 overflow-hidden bg-black text-center">
            {/* Background */}
            <div className="absolute inset-0 z-0 bg-black">
                {/* Very Subtle Gradient Mesh for depth, kept dark */}
                <div className="absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[20%] left-[-20%] w-[90vw] h-[90vw] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none" />
            </div>

            {/* Content */}
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="relative z-30 flex flex-col items-center gap-8 w-full max-w-sm mx-auto"
            >


                {/* Text Content */}
                <div className="space-y-4">
                    <motion.h1
                        variants={staggerItem}
                        className="text-[#FF5F15] text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase"
                    >
                        SaaS Product Strategy & MVP Development
                    </motion.h1>

                    <motion.h2
                        variants={staggerItem}
                        className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]"
                    >
                        Turning Great Ideas Into Great Products
                    </motion.h2>
                </div>

                {/* Actions */}
                <motion.div
                    variants={staggerItem}
                    className="flex flex-row items-center justify-center gap-4 mt-4 w-full"
                >
                    <Button
                        asChild
                        className="rounded-full bg-[#FF5F15] text-white hover:bg-[#FF5F15]/90 font-bold h-12 px-8 text-base shadow-[0_4px_20px_rgba(255,95,21,0.25)] border-none transition-transform active:scale-95"
                    >
                        <Link to="/contact">Get Started</Link>
                    </Button>

                    <Button
                        asChild
                        variant="outline"
                        className="rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 h-12 px-8 text-base backdrop-blur-sm transition-transform active:scale-95"
                    >
                        <Link to="/services">Our Services</Link>
                    </Button>
                </motion.div>
            </motion.div>
        </section>
    );
}
