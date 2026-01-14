import { useLocation } from "react-router-dom";
import AppRoutes from "../AppRoutes";
import MobileNav from "@/components/mobile/MobileNav";
import MobileHero from "@/components/mobile/MobileHero";
import { AnimatePresence, motion } from "framer-motion";

const MobileLayout = () => {
    const location = useLocation();
    const isHome = location.pathname === "/";

    return (
        <div className="mobile-layout relative min-h-[100dvh] bg-black text-white w-full overflow-x-hidden selection:bg-orange-500/30">

            {/* Main Content Wrapper */}
            <main className="relative w-full z-10 pb-28"> {/* Increased padding for bottom dock */}
                {isHome && <MobileHero />}

                {/* Page Content */}
                <div className={isHome ? "relative z-20 bg-background -mt-6 pt-10 rounded-t-[2.5rem] border-t border-white/10 shadow-[0_-10px_40px_-5px_rgba(0,0,0,0.8)]" : "pt-safe"}>
                    <AppRoutes />
                </div>
            </main>

            {/* Floating Navigation Dock */}
            <MobileNav />
        </div>
    );
};

export default MobileLayout;

