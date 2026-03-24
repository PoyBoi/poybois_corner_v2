"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";
import { GithubIcon, LinkedInIcon, XTwitterIcon } from "@/lib/icons";
import { personalInfo } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";

const TYPED_STRINGS = [
  "AI/ML Engineer",
  "Full-Stack Developer",
  "Computer Vision Specialist",
  "NLP Enthusiast",
  "Open Source Builder",
];

function TypedText() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = TYPED_STRINGS[currentIndex];

    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 80);
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setCurrentIndex((i) => (i + 1) % TYPED_STRINGS.length);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, deleting, currentIndex]);

  return (
    <span className="font-mono" style={{ color: "#00f5ff" }}>
      {displayed}
      <span className="cursor-blink ml-0.5" style={{ color: "#bf00ff" }}>|</span>
    </span>
  );
}

// Animated particle / floating orbs background
function CyberBackground() {
  const orbs = Array.from({ length: 6 }, (_, i) => i);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-10"
          style={{
            width: Math.random() * 300 + 100,
            height: Math.random() * 300 + 100,
            background: i % 2 === 0 ? "#00f5ff" : "#bf00ff",
            left: `${(i * 18 + 5) % 90}%`,
            top: `${(i * 22 + 10) % 80}%`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
        />
      ))}
      {/* Grid lines */}
      <div className="absolute inset-0 cyber-grid opacity-50" />
    </div>
  );
}

export default function Hero() {
  const { theme } = useTheme();

  const scrollToNext = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: theme === "dark" ? "#0a0a0f" : "#f0f4ff" }}
    >
      <CyberBackground />

      {/* Corner decorations */}
      <div
        className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 opacity-40"
        style={{ borderColor: "#00f5ff" }}
      />
      <div
        className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 opacity-40"
        style={{ borderColor: "#bf00ff" }}
      />
      <div
        className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 opacity-40"
        style={{ borderColor: "#bf00ff" }}
      />
      <div
        className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 opacity-40"
        style={{ borderColor: "#00f5ff" }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono mb-8"
          style={{
            background: "rgba(0,245,255,0.08)",
            border: "1px solid rgba(0,245,255,0.3)",
            color: "#00f5ff",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "#39ff14" }}
          />
          Available for opportunities
        </motion.div>

        {/* Dev name / glitch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-4"
        >
          <h2
            className="text-sm font-mono tracking-[0.4em] uppercase mb-3 opacity-70"
            style={{ color: theme === "dark" ? "#e2e8f0" : "#0f0f1a" }}
          >
            Hello, I&apos;m
          </h2>
          <div className="glitch-wrapper inline-block" data-text={personalInfo.name}>
            <h1
              className={`text-6xl md:text-8xl font-black tracking-tight leading-none ${
                theme === "dark" ? "text-white" : "text-slate-900"
              }`}
            >
              {personalInfo.name}
            </h1>
          </div>
        </motion.div>

        {/* Dev name badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-6"
        >
          <span
            className="px-4 py-1 rounded font-mono text-sm font-bold tracking-widest"
            style={{
              background: "linear-gradient(135deg, rgba(191,0,255,0.2), rgba(0,245,255,0.2))",
              border: "1px solid rgba(191,0,255,0.4)",
              color: "#bf00ff",
            }}
          >
            aka {personalInfo.devName}
          </span>
        </motion.div>

        {/* Typed role */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl font-medium mb-6 h-8"
          style={{ color: theme === "dark" ? "#94a3b8" : "#475569" }}
        >
          <TypedText />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: theme === "dark" ? "#64748b" : "#64748b" }}
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-lg font-semibold text-sm tracking-wider uppercase cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #00f5ff, #0099ff)",
              color: "#0a0a0f",
              boxShadow: "0 0 30px rgba(0,245,255,0.4)",
            }}
          >
            View Projects
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-lg font-semibold text-sm tracking-wider uppercase cursor-pointer border"
            style={{
              borderColor: "rgba(191,0,255,0.5)",
              background: "rgba(191,0,255,0.05)",
              color: "#bf00ff",
            }}
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-6"
        >
          {[
            { icon: GithubIcon, href: personalInfo.github, label: "GitHub" },
            { icon: LinkedInIcon, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: XTwitterIcon, href: personalInfo.twitter, label: "Twitter" },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-lg border transition-all duration-200"
              style={{
                borderColor: "rgba(0,245,255,0.2)",
                background: "rgba(0,245,255,0.05)",
                color: theme === "dark" ? "#94a3b8" : "#475569",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.6)";
                (e.currentTarget as HTMLElement).style.color = "#00f5ff";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 15px rgba(0,245,255,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.2)";
                (e.currentTarget as HTMLElement).style.color = theme === "dark" ? "#94a3b8" : "#475569";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
              title={label}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ color: theme === "dark" ? "#475569" : "#94a3b8" }}
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <ChevronDown size={20} style={{ color: "#00f5ff" }} />
      </motion.button>
    </section>
  );
}
