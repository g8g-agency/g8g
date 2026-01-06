import { Star, Play } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
    {
        type: "video",
        name: "Craig Tortolani",
        role: "CPO at Dekryption Labs",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2500&auto=format&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
        text: "g8g's strategic approach to our MVP development was a game changer for Dekryption Labs."
    },
    {
        type: "quote",
        name: "Alex Friedman",
        role: "CEO at Open Path",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop",
        text: "Not only is the g8g team extremely communicative, their work is exceptional. I have never worked with a team so talented while also being competitively priced."
    },
    {
        type: "video",
        name: "KlickEx Team",
        role: "Fintech Solutions",
        image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=2669&auto=format&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop",
        text: "Partnering with g8g on our fintech solution ensured bank-grade security and rapid deployment."
    },
    {
        type: "video",
        name: "George Fry",
        role: "Founder at Neap",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2500&auto=format&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop",
        text: "Neap's founder journey was accelerated by g8g's rapid prototyping and design expertise."
    },
    {
        type: "video",
        name: "Andre Guerra",
        role: "Co-Owner at RADCAT Design",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
        text: "RADCAT Design scales effortlessly with g8g as our dedicated technical partner."
    },
    {
        type: "quote",
        name: "Kevin Alvarez",
        role: "Founder & General Partner, Predictive",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop",
        text: "g8g's ability to translate concepts and rough design mock-ups into high-fidelity assets was very impressive. They maintained simple elegance in the design aesthetic perfectly."
    }
];

const ClientReviewsSection = () => {
    return (
        <section className="bg-white text-black py-20 w-full px-4 md:px-8 border-t border-zinc-100">
            <div className="w-full">
                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-16 gap-4">
                    <div>
                        <p className="text-zinc-500 text-sm tracking-widest uppercase mb-4 font-bold">
                            SUCCESS STORIES
                        </p>
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight max-w-4xl leading-[1.1] text-black">
                            Trusted by Founders
                        </h2>
                        <p className="text-zinc-500 mt-4 max-w-2xl mx-auto text-lg">
                            Join partners who have launched <span className="text-black font-semibold">$85k+</span> avg. value projects with <span className="text-black font-semibold">90%+</span> on-time delivery.
                        </p>
                    </div>
                </div>

                {/* Reviews Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="rounded-3xl p-6 bg-zinc-50 flex flex-col h-full min-h-[400px]"
                        >
                            {/* Header: Avatar & Name */}
                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div>
                                    <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                                    <p className="text-zinc-500 text-sm">{item.role}</p>
                                </div>
                            </div>

                            {/* Quote Text (Always Visible) */}
                            <p className="text-lg leading-relaxed text-zinc-800 font-medium mb-6">
                                "{item.text}"
                            </p>

                            {/* Video Thumbnail (If applicable) */}
                            {item.type === 'video' && (
                                <div className="relative w-full h-48 rounded-2xl overflow-hidden group cursor-pointer mt-auto">
                                    <img
                                        src={item.thumbnail}
                                        alt="Video thumbnail"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                                <Play className="w-3 h-3 ml-0.5 fill-black text-black" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientReviewsSection;

