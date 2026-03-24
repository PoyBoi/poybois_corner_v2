"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedInIcon, XTwitterIcon } from "@/lib/icons";
import { personalInfo } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";

const socialLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    handle: "@PoyBoi",
    href: personalInfo.github,
    color: "#00f5ff",
    desc: "Check out my open source projects",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    handle: "parv--sharma",
    href: personalInfo.linkedin,
    color: "#0077b5",
    desc: "Let's connect professionally",
  },
  {
    icon: XTwitterIcon,
    label: "Twitter / X",
    handle: "@poyboi_",
    href: personalInfo.twitter,
    color: "#bf00ff",
    desc: "Follow for tech updates",
  },
  {
    icon: Mail,
    label: "Email",
    handle: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "#ff6b35",
    desc: "Drop me a message directly",
  },
];

export default function Contact() {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="cyber-divider mb-0" />

      <div className="max-w-7xl mx-auto px-6 pt-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs font-mono tracking-[0.4em] uppercase mb-4 block"
            style={{ color: "#ff6b35" }}
          >
            04 / Contact
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black mb-4 ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Let&apos;s Connect
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded mb-6"
            style={{ background: "linear-gradient(90deg, #ff6b35, #bf00ff)" }}
          />
          <p
            className="text-base max-w-md mx-auto"
            style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
          >
            Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: CTA + Email */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="cyber-card rounded-2xl p-8 mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} style={{ color: "#00f5ff" }} />
                <span
                  className="text-sm font-mono"
                  style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
                >
                  Based in {personalInfo.location}
                </span>
              </div>

              <h3
                className={`text-2xl font-black mb-4 ${
                  theme === "dark" ? "text-white" : "text-slate-900"
                }`}
              >
                Open to Opportunities
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
              >
                I&apos;m currently available for freelance projects, collaborations, and full-time opportunities. Especially interested in AI/ML, LLM applications, and impactful tech.
              </p>

              {/* Email copy */}
              <div
                className="flex items-center justify-between p-4 rounded-xl border mb-4"
                style={{
                  borderColor: "rgba(0,245,255,0.2)",
                  background: "rgba(0,245,255,0.04)",
                }}
              >
                <span
                  className="font-mono text-sm"
                  style={{ color: theme === "dark" ? "#e2e8f0" : "#0f0f1a" }}
                >
                  {personalInfo.email}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={copyEmail}
                  className="p-2 rounded-lg transition-all duration-200 cursor-pointer"
                  style={{
                    color: copied ? "#39ff14" : "#00f5ff",
                    background: copied ? "rgba(57,255,20,0.1)" : "rgba(0,245,255,0.1)",
                  }}
                  title="Copy email"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </motion.button>
              </div>

              <motion.a
                href={`mailto:${personalInfo.email}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm"
                style={{
                  background: "linear-gradient(135deg, #00f5ff, #0099ff)",
                  color: "#0a0a0f",
                  boxShadow: "0 0 30px rgba(0,245,255,0.3)",
                }}
              >
                <Send size={16} />
                Send Email
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {socialLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 8, scale: 1.01 }}
                  className="cyber-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer group"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${link.color}15`,
                      border: `1px solid ${link.color}30`,
                      color: link.color,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className={`font-bold text-sm ${
                          theme === "dark" ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {link.label}
                      </span>
                    </div>
                    <div
                      className="text-xs font-mono mb-1"
                      style={{ color: link.color }}
                    >
                      {link.handle}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
                    >
                      {link.desc}
                    </div>
                  </div>
                  <div
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: link.color }}
                  >
                    →
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
