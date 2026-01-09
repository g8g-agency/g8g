import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/portfolio" },
    { label: "About", href: "/about" },
];

const PhenomenonEase = [0.76, 0, 0.24, 1] as const;

const MobileMenuOverlay = () => {
    const [open, setOpen] = useState(false);

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <button className="fixed top-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white transition-colors hover:bg-white/20 active:scale-95">
                    <AnimatePresence mode="wait">
                        {open ? (
                            <motion.div
                                key="close"
                                initial={{ opacity: 0, rotate: -45 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: 45 }}
                            >
                                <X className="h-6 w-6" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="menu"
                                initial={{ opacity: 0, rotate: 45 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: -45 }}
                            >
                                <Menu className="h-6 w-6" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </button>
            </Dialog.Trigger>

            <AnimatePresence>
                {open && (
                    <Dialog.Portal forceMount>
                        <Dialog.Content asChild forceMount>
                            <motion.div
                                initial={{ y: "-100%" }}
                                animate={{ y: "0%" }}
                                exit={{ y: "-100%" }}
                                transition={{ duration: 1.2, ease: PhenomenonEase }}
                                className="fixed inset-0 z-40 bg-background flex flex-col justify-between px-5 pt-32 pb-10"
                            >
                                {/* Links Container */}
                                <div className="flex flex-col space-y-2">
                                    {links.map((link, index) => (
                                        <motion.div
                                            key={link.label}
                                            initial={{ opacity: 0, y: 100 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 100 }}
                                            transition={{
                                                delay: 0.5 + index * 0.1, // Stagger after curtain drop
                                                duration: 0.8,
                                                ease: PhenomenonEase,
                                            }}
                                        >
                                            <Link
                                                to={link.href}
                                                onClick={() => setOpen(false)}
                                                className="block text-[12vw] font-black uppercase leading-[0.9] tracking-tighter text-foreground hover:text-muted-foreground transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Footer */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: 1, duration: 0.8 }}
                                    className="flex flex-col gap-4"
                                >
                                    <div className="h-px w-full bg-border" />
                                    <div className="flex justify-between items-end">
                                        <div className="text-sm text-muted-foreground">
                                            © 2024 G8G
                                            <br />
                                            All rights reserved.
                                        </div>
                                        <div className="flex gap-4">
                                            {/* Social placeholders */}
                                            <div className="h-8 w-8 rounded-full bg-muted" />
                                            <div className="h-8 w-8 rounded-full bg-muted" />
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </Dialog.Content>
                    </Dialog.Portal>
                )}
            </AnimatePresence>
        </Dialog.Root>
    );
};

export default MobileMenuOverlay;
