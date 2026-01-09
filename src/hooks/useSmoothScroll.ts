import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile } from "./useIsMobile";

gsap.registerPlugin(ScrollTrigger);

export const useSmoothScroll = () => {
    const lenisRef = useRef<Lenis | null>(null);
    const isMobile = useIsMobile();

    useEffect(() => {
        // Mobile-specific config for "Inertia" feel
        const mobileConfig = {
            duration: 1.5,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 1.5,
            smoothTouch: true, // Enable lenis on touch devices
        };

        // Desktop config (Standard heavy feel)
        const desktopConfig = {
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        };

        const config = isMobile ? mobileConfig : desktopConfig;

        const lenis = new Lenis(config);
        lenisRef.current = lenis;

        // Sync Lenis with GSAP ScrollTrigger
        lenis.on("scroll", ScrollTrigger.update);

        // Integrates Lenis's RAF into GSAP's ticker for perfect sync
        const update = (time: number) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);

        // Optional: Lag smoothing
        // gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(update);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, [isMobile]); // Re-initialize if device type somehow changes (unlikely) or on mount

    return lenisRef;
};
