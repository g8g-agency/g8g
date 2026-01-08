import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, MoveRight, Sparkles } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import SparkleButton from "./SparkleButton";

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string; href: string }
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ref={ref as any}
          to={href}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-300 ease-out",
            className
          )}
          {...props}
        >
          <div className="text-lg font-medium leading-none text-foreground transition-colors group-hover:text-primary mb-2 flex items-center justify-between">
            {title}
            <MoveRight className="h-4 w-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 text-primary" />
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/80">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [navValue, setNavValue] = useState("");
  const location = useLocation();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  const [isPending, startTransition] = React.useTransition();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      const newIsScrolled = latest > window.innerHeight - 100;
      if (newIsScrolled !== isScrolled) {
        setIsScrolled(newIsScrolled);
      }
    });
    return () => unsubscribe();
  }, [scrollY, isScrolled]);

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

  return (
    <div className="fixed top-0 w-full z-50 flex justify-center pt-6 px-4">
      <motion.nav
        initial={{ padding: "1rem 2rem", borderRadius: "2rem", maxWidth: "72rem" }}
        animate={{
          padding: isScrolled ? "0.75rem 1.5rem" : "1rem 2rem",
          borderRadius: navValue ? "2rem 2rem 0 0" : (isScrolled ? "1.5rem" : "2rem"),
          maxWidth: isScrolled ? "60rem" : "72rem",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "border border-border/50 shadow-sm w-full relative transition-colors duration-300",
          navValue ? "bg-background/95 text-black border-transparent" : "bg-background/95 text-black"
        )}
      >
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1 group" onClick={handleScrollTop}>
            <motion.span
              className={cn("text-3xl font-medium tracking-tight text-black")}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              g<span className="text-[#FF5F15] inline-block">8</span>g
            </motion.span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <NavigationMenu value={navValue} onValueChange={(val) => startTransition(() => setNavValue(val))} delayDuration={0}>
              <NavigationMenuList>
                {links.map((link) => (
                  <NavigationMenuItem key={link.path} value={link.label}>
                    {link.children ? (
                      <>
                        <NavigationMenuTrigger
                          className={cn(
                            "bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[active]:bg-transparent p-0 h-auto text-sm font-medium transition-all duration-200 text-black hover:text-black/70 data-[state=open]:text-black"
                          )}
                        >
                          {link.label}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid gap-8 p-12 w-full lg:grid-cols-[400px_1fr] min-h-[60vh]">
                            <li className="row-span-3 h-full">
                              <NavigationMenuLink asChild>
                                <Link
                                  className="flex h-full w-full select-none flex-col justify-between rounded-2xl bg-zinc-50 border border-zinc-200 p-8 no-underline outline-none focus:shadow-md animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 fill-mode-forwards group/card"
                                  to="/contact"
                                  onClick={handleScrollTop}
                                >
                                  <div className="space-y-6">
                                    <div>
                                      <div className="text-5xl font-semibold text-foreground mb-4 leading-tight tracking-tight">
                                        Turn your ideas into <span className="text-black">Great Product</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="mt-8">
                                    <div className="group/button inline-flex items-center justify-center rounded-full bg-[#FF5F15] px-6 py-3 text-sm font-medium text-white shadow-xl shadow-[#FF5F15]/20 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF5F15]/30 hover:scale-[1.02]">
                                      Let's Talk <MoveRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                                    </div>
                                  </div>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                            <div className="flex flex-col gap-6 h-full justify-center px-8 border-l border-zinc-300">
                              {link.children.map((child, index) => (
                                <ListItem
                                  key={child.title}
                                  title={child.title}
                                  href={child.href}
                                  className="group rounded-xl p-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-8 fill-mode-forwards hover:bg-zinc-50 hover:pl-8 text-black"
                                  style={{ animationDelay: `${(index * 150) + 200}ms` }}
                                  onClick={handleScrollTop}
                                >
                                  {child.description}
                                </ListItem>
                              ))}
                            </div>
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={link.path}
                        onClick={handleScrollTop}
                        className={cn(
                          "text-sm font-medium transition-all duration-200 block text-black hover:text-black/70"
                        )}
                      >
                        <NavigationMenuLink className={navigationMenuTriggerStyle() + " bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[active]:bg-transparent h-auto p-0 hover:bg-transparent text-black"}>
                          {link.label}
                        </NavigationMenuLink>
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
            <SparkleButton to="/contact" className="!py-2 !px-5 text-sm" onClick={handleScrollTop}>Start Project</SparkleButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn("md:hidden text-black")}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {
          isOpen && (
            <div className="md:hidden py-4 space-y-4 border-t border-white/10 mt-4">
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
          )
        }
      </motion.nav >
    </div >
  );
};

export default Navigation;
