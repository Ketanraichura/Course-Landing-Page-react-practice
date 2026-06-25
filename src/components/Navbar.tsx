import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "The Challenge", href: "#problems" },
    { name: "The System", href: "#solution" },
    { name: "The Founder", href: "#founder" },
    { name: "Curriculum", href: "#curriculum" },
    { name: "Showcase", href: "#showcase" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Apply", href: "#apply" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[76px] flex items-center transition-all duration-300 ${isScrolled
            ? "bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg"
            : "bg-slate-900/40 backdrop-blur-sm border-b border-slate-800/20"
          }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-display font-black text-lg md:text-xl text-white tracking-tight flex items-center gap-2 group"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center text-white text-base font-extrabold shadow-md group-hover:scale-105 transition-transform">
              I
            </span>
            <span>
              IGNITE<span className="text-primary font-light">THE</span>ROOM
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-[14px] font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#apply"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary-dark text-white px-5 py-2.5 rounded-lg font-sans font-semibold text-[14px] shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-200 group"
            >
              <span>Apply For Access</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[76px] z-40 bg-slate-900/98 backdrop-blur-xl lg:hidden flex flex-col justify-between p-6 border-t border-slate-800"
          >
            <nav className="flex flex-col gap-6 py-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-lg font-semibold text-slate-200 hover:text-primary transition-colors py-2 border-b border-slate-800"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            <div className="pb-12 flex flex-col gap-4">
              <a
                href="#apply"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full justify-center inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-3.5 rounded-lg font-sans font-semibold text-base shadow-md transition-all duration-200"
              >
                <span>Apply For Access Now</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <div className="text-center text-xs text-slate-500">
                ✓ Risk-Free Application | ✓ Immediate Evaluation
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
