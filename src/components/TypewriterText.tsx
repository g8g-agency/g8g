"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TypewriterTextProps {
    text: string;
    className?: string;
    delay?: number;
    speed?: number;
}

export const TypewriterText = ({ text, className = "", delay = 0, speed = 0.03 }: TypewriterTextProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.5 }); // animate every time it comes into view? Or once? User didn't specify. "running text animation through out the page" implies constant activity or on scroll. Usually once is safer to avoid annoyance, but "running text" might imply loops. 
    // "like typewriter or keyboard" usually means entry animation. 
    // Let's stick to 'once: true' for now to be safe, or 'once: false' if we want it to replay. 
    // Let's go with 'once: true' for less distraction, unless user insists.

    // Actually, let's use a simple sentence reveal.

    const sentence = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.5,
                staggerChildren: speed, // rapid typing
                delayChildren: delay,
            },
        },
    };

    const letter = {
        hidden: { opacity: 0, y: 0 },
        visible: {
            opacity: 1,
            y: 0,
        },
    };

    return (
        <motion.span
            ref={ref}
            className={className}
            variants={sentence}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {text.split("").map((char, index) => (
                <motion.span key={index} variants={letter}>
                    {char}
                </motion.span>
            ))}
        </motion.span>
    );
};

export default TypewriterText;
