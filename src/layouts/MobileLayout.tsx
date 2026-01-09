import AppRoutes from "../AppRoutes";
import MobileMenuOverlay from "@/components/MobileMenuOverlay";

const MobileLayout = () => {
    return (
        <div className="mobile-layout relative min-h-[100dvh] bg-black text-white overflow-x-hidden">
            {/* Background Video */}
            <div className="fixed inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    {/* Using homepage-video-new.mp4 as it seems to be the main brand video */}
                    <source src="/videos/homepage-video-new.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            </div>

            {/* Main Container */}
            <div className="relative z-10 flex flex-col">
                {/* Hero Section */}
                <section className="h-[90dvh] flex flex-col justify-end px-5 pb-12">
                    {/* Brand/Tagline - Phenomenon Style */}
                    <h1 className="text-[13vw] leading-[0.9] tracking-tighter font-bold uppercase mb-6">
                        Future
                        <br />
                        <span className="text-muted-foreground">Is Here</span>
                    </h1>

                    <p className="text-[1.125rem] text-muted-foreground max-w-[80%] leading-relaxed">
                        We build high-performance digital products that scale with your vision.
                    </p>
                </section>

                {/* Content Wrapper */}
                <div className="bg-black/80 backdrop-blur-md min-h-screen px-5 pt-10">
                    <AppRoutes />
                </div>
            </div>

            {/* Menu Overlay */}
            <MobileMenuOverlay />
        </div>
    );
};

export default MobileLayout;
