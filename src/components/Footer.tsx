"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedInIcon, XTwitterIcon } from "@/lib/icons";
import { personalInfo } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t" style={{ borderColor: "rgba(0,245,255,0.1)" }}>
      <div className="cyber-divider" />
      <div
        className="py-12 px-6 max-w-7xl mx-auto"
        style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div>
            <div
              className="text-lg font-black tracking-widest uppercase mb-1"
              style={{ color: "#00f5ff" }}
            >
              {personalInfo.devName}
            </div>
            <div className="text-xs font-mono">{personalInfo.name}</div>
          </div>

          {/* Center */}
          <div className="text-center">
            <p className="text-xs font-mono">
              Built with{" "}
              <span style={{ color: "#bf00ff" }}>Next.js</span> &{" "}
              <span style={{ color: "#00f5ff" }}>Tailwind CSS</span>
            </p>
            <p className="text-xs font-mono mt-1 opacity-60">
              © {year} {personalInfo.name}. All rights reserved.
            </p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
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
                className="p-2 rounded-lg border transition-all duration-200"
                style={{
                  borderColor: "rgba(0,245,255,0.15)",
                  color: theme === "dark" ? "#64748b" : "#94a3b8",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#00f5ff";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = theme === "dark" ? "#64748b" : "#94a3b8";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.15)";
                }}
                title={label}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
