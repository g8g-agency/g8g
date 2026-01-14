import { Link } from "react-router-dom";
import { Mail, Phone, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4">

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-16">
          <motion.a
            href="#"
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Linkedin size={20} />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Phone size={20} />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-secondary-foreground/5 flex items-center justify-center text-white/60 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <Mail size={20} />
          </motion.a>
        </div>

        {/* Large Logo */}
        <div className="text-center mb-20">
          <h1 className="text-[12vw] font-medium leading-none tracking-tighter opacity-20 bg-clip-text text-transparent bg-gradient-to-b from-white to-transparent select-none">
            g8g<span className="text-[0.2em] align-super">®</span>
          </h1>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs text-white/40">
          <p>© 2025 g8g. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>

            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;