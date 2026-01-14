import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Copy, FolderKanban, Layers, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MobileNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [expandedLink, setExpandedLink] = useState<string | null>(null);
    const location = useLocation();

    const handleScrollTop = () => {
        window.scrollTo(0, 0);
    };

    const toggleSubmenu = (path: string) => {
        setExpandedLink(expandedLink === path ? null : path);
    };

    const links = [
        {
            path: "/services",
            label: "Services",
            icon: Layers,
            children: [
                {
                    title: "Product Strategy",
                    href: "/services#product-strategy",
                    description: "Get clarity before you build. Define the right product and create an actionable plan.",
                },
                {
                    title: "MVP Development",
                    href: "/services#mvp-development",
                    description: "Build scalable web apps and SaaS platforms that launch fast and perform flawlessly.",
                },
            ],
        },
        { path: "/process", label: "Process", icon: Copy },
        { path: "/portfolio", label: "Portfolio", icon: FolderKanban },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <>
            {/* Backdrop / Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Menu Sheet */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: "150%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "150%" }}
                        transition={{
                            type: "spring",
                            damping: 40,
                            stiffness: 250,
                            mass: 1.2
                        }}
                        className="fixed bottom-24 left-4 right-4 z-50 bg-[#0A0A0A] border border-white/10 rounded-[2rem] p-6 shadow-2xl overflow-hidden"
                    >
                        <div className="flex flex-col space-y-6">
                            <div className="flex items-center justify-between pl-2">
                                <span className="text-xl font-bold tracking-tight">Menu</span>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="rounded-full hover:bg-white/10"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <X className="w-5 h-5" />
                                </Button>
                            </div>

                            <div className="space-y-1 max-h-[60vh] overflow-y-auto">
                                {links.map((link) => (
                                    <div key={link.path} className="space-y-1">
                                        <div
                                            className={`flex items-center justify-between p-4 rounded-xl transition-colors cursor-pointer ${isActive(link.path)
                                                ? "bg-white text-black"
                                                : "text-zinc-400 hover:text-white hover:bg-white/5"
                                                }`}
                                            onClick={() => {
                                                if (link.children) {
                                                    toggleSubmenu(link.path);
                                                } else {
                                                    setIsOpen(false);
                                                    handleScrollTop();
                                                }
                                            }}
                                        >
                                            <div className="flex items-center gap-4">
                                                <link.icon className="w-5 h-5" />
                                                {link.children ? (
                                                    <span className="font-medium text-lg">{link.label}</span>
                                                ) : (
                                                    <Link to={link.path} className="font-medium text-lg w-full block">
                                                        {link.label}
                                                    </Link>
                                                )}
                                            </div>
                                            {link.children && (
                                                <motion.div
                                                    animate={{ rotate: expandedLink === link.path ? 180 : 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 opacity-50">
                                                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </motion.div>
                                            )}
                                        </div>

                                        {/* Render Children if they exist */}
                                        <AnimatePresence>
                                            {link.children && expandedLink === link.path && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pl-14 space-y-1 pb-2">
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.href}
                                                                to={child.href}
                                                                className="block py-3 px-4 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-white/5 text-base"
                                                                onClick={() => { setIsOpen(false); handleScrollTop(); }}
                                                            >
                                                                {child.title}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                                <div className="pt-4">
                                    <Button asChild className="w-full h-14 bg-[#FF5F15] hover:bg-[#FF5F15]/90 text-white rounded-full text-lg font-medium shadow-[0_0_20px_-5px_#FF5F15]">
                                        <Link to="/contact" onClick={() => { setIsOpen(false); handleScrollTop(); }}>
                                            Start Project
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom Dock */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center gap-2 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                <Button
                    asChild
                    variant="ghost"
                    className={`rounded-full w-12 h-12 p-0 ${location.pathname === '/' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                >
                    <Link to="/" onClick={handleScrollTop}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                            <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </Button>

                <div className="w-px h-6 bg-white/10 mx-2" />

                <Button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`rounded-full h-12 px-6 transition-all ${isOpen ? "bg-white text-black" : "bg-[#FF5F15] text-white hover:bg-[#FF5F15]/90"}`}
                >
                    <span className="mr-2 font-medium">{isOpen ? "Close" : "Menu"}</span>
                    {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
            </div>
        </>
    );
};

export default MobileNav;
