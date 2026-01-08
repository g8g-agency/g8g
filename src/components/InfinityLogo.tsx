import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const InfinityLogo = ({ className }: { className?: string }) => {
    return (
        <motion.div
            className={cn("relative flex items-center justify-center", className)}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
            <motion.img
                src="/logo-infinity-v4.png"
                alt="Infinity Logo"
                width="800"
                height="800"
                sizes="(max-width: 768px) 100vw, 50vw"
                // @ts-ignore - native attribute not in React types yet
                fetchpriority="high"
                decoding="async"
                className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,165,0,0.3)]"
                animate={{
                    y: [-4, 4, -4],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </motion.div>
    );
};

export default InfinityLogo;
