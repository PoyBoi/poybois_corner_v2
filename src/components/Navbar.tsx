"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { personalInfo } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["hero", "about", "projects", "skills", "contact"];
      const current = sections.find((s) => {
        const el = document.getElementById(s);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom > 100;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl border-b"
            : ""
        }`}
        style={{
          background: scrolled
            ? theme === "dark"
              ? "rgba(10,10,15,0.9)"
              : "rgba(240,244,255,0.9)"
            : "transparent",
          borderColor: scrolled ? "rgba(0,245,255,0.2)" : "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); scrollTo("#hero"); }}
            className="text-xl font-bold tracking-widest uppercase cursor-pointer"
            style={{ color: "#00f5ff" }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="glow-cyan">{personalInfo.devName}</span>
            <span
              className="ml-1 text-xs font-mono opacity-60"
              style={{ color: theme === "dark" ? "#e2e8f0" : "#0f0f1a" }}
            >
              _v2
            </span>
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-sm font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer relative group ${
                  activeSection === link.href.replace("#", "")
                    ? "text-cyan-400"
                    : theme === "dark"
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-px transition-all duration-200 group-hover:w-full"
                  style={{
                    width: activeSection === link.href.replace("#", "") ? "100%" : "0",
                    background: "linear-gradient(90deg, #00f5ff, #bf00ff)",
                  }}
                />
              </button>
            ))}

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg border transition-all duration-200"
              style={{
                borderColor: "rgba(0,245,255,0.3)",
                background: "rgba(0,245,255,0.05)",
                color: "#00f5ff",
              }}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg border"
              style={{ borderColor: "rgba(0,245,255,0.3)", color: "#00f5ff" }}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg border"
              style={{ borderColor: "rgba(0,245,255,0.3)", color: "#00f5ff" }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden backdrop-blur-xl border-b"
            style={{
              background: theme === "dark" ? "rgba(10,10,15,0.95)" : "rgba(240,244,255,0.95)",
              borderColor: "rgba(0,245,255,0.2)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(link.href)}
                  className={`text-sm font-mono tracking-wider uppercase text-left py-2 border-b cursor-pointer ${
                    theme === "dark" ? "border-slate-800" : "border-slate-200"
                  } ${
                    activeSection === link.href.replace("#", "")
                      ? "text-cyan-400"
                      : theme === "dark"
                      ? "text-slate-300"
                      : "text-slate-700"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
