import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const MobileNav = ({ isOpen, setIsOpen }: MobileNavProps) => {
    const location = useLocation();

    const handleScrollTop = () => {
        window.scrollTo(0, 0);
    };

    const links = [
        {
            path: "/services",
            label: "Services",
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
        { path: "/process", label: "Process" },
        { path: "/portfolio", label: "Portfolio" },
    ];

    const isActive = (path: string) => location.pathname === path;

    if (!isOpen) return null;

    return (
        <div className="md:hidden py-4 space-y-4 border-t border-white/10 mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
            {links.map((link) => (
                <div key={link.path}>
                    <Link
                        to={link.path}
                        className={`block text-sm font-medium transition-colors mb-2 ${isActive(link.path) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                            }`}
                        onClick={() => { setIsOpen(false); handleScrollTop(); }}
                    >
                        {link.label}
                    </Link>
                    {link.children && (
                        <div className="pl-4 space-y-2 border-l border-white/10 ml-2">
                            {link.children.map((child) => (
                                <Link
                                    key={child.title}
                                    to={child.href}
                                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    onClick={() => { setIsOpen(false); handleScrollTop(); }}
                                >
                                    {child.title}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            ))}
            <Button asChild className="w-full bg-[#FF5F15] hover:bg-[#FF5F15]/90 text-white rounded-full border-none">
                <Link to="/contact" onClick={() => { setIsOpen(false); handleScrollTop(); }}>
                    Start Project
                </Link>
            </Button>
        </div>
    );
};

export default MobileNav;
