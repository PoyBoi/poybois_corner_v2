"use client";

import { motion } from "framer-motion";
import { personalInfo, experience } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";
import { MapPin, Code2, Sparkles, Briefcase } from "lucide-react";

const stats = [
  { label: "Open Source Stars", value: "70+", icon: "⭐" },
  { label: "AI Projects Built", value: "10+", icon: "🤖" },
  { label: "Technologies", value: "20+", icon: "⚙️" },
  { label: "Commits This Year", value: "∞", icon: "💻" },
];

export default function About() {
  const { theme } = useTheme();

  return (
    <section id="about" className="py-24 relative">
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
            style={{ color: "#00f5ff" }}
          >
            01 / About
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black mb-4 ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Who Am I?
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded"
            style={{ background: "linear-gradient(90deg, #00f5ff, #bf00ff)" }}
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="cyber-card rounded-2xl p-8 corner-decoration h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="p-2 rounded-lg"
                  style={{ background: "rgba(0,245,255,0.1)", color: "#00f5ff" }}
                >
                  <Code2 size={20} />
                </div>
                <h3
                  className={`text-xl font-bold ${
                    theme === "dark" ? "text-white" : "text-slate-900"
                  }`}
                >
                  {personalInfo.name}
                </h3>
              </div>

              <p
                className="leading-relaxed mb-6 text-base"
                style={{ color: theme === "dark" ? "#94a3b8" : "#475569" }}
              >
                {personalInfo.bio}
              </p>

              <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "#00f5ff" }}>
                <MapPin size={14} />
                <span>{personalInfo.location}</span>
              </div>

              <div className="flex items-center gap-2 text-sm mb-6" style={{ color: theme === "dark" ? "#64748b" : "#64748b" }}>
                <Sparkles size={14} style={{ color: "#bf00ff" }} />
                <span>Currently building AI-powered tools & exploring the frontier of LLMs</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {["AI Researcher", "Open Source Dev", "Creative Coder", "Problem Solver"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono rounded-full"
                    style={{
                      background: "rgba(0,245,255,0.08)",
                      border: "1px solid rgba(0,245,255,0.2)",
                      color: "#00f5ff",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Stats + Experience */}
          <div className="space-y-6">
            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="cyber-card rounded-xl p-5 text-center"
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div
                    className="text-2xl font-black mb-1"
                    style={{ color: "#00f5ff" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-mono"
                    style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Experience Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="cyber-card rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="p-2 rounded-lg"
                  style={{ background: "rgba(191,0,255,0.1)", color: "#bf00ff" }}
                >
                  <Briefcase size={20} />
                </div>
                <h3
                  className={`text-lg font-bold ${
                    theme === "dark" ? "text-white" : "text-slate-900"
                  }`}
                >
                  Experience
                </h3>
              </div>

              <div className="space-y-6">
                {experience.map((exp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.4 }}
                    className="relative pl-6 border-l-2"
                    style={{ borderColor: i === 0 ? "#00f5ff" : "rgba(0,245,255,0.2)" }}
                  >
                    <div
                      className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2"
                      style={{
                        background: i === 0 ? "#00f5ff" : "transparent",
                        borderColor: "#00f5ff",
                      }}
                    />
                    <div
                      className="text-xs font-mono mb-1"
                      style={{ color: "#00f5ff" }}
                    >
                      {exp.period}
                    </div>
                    <div
                      className={`font-bold text-sm mb-1 ${
                        theme === "dark" ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {exp.title}
                    </div>
                    <div
                      className="text-xs mb-2 font-mono"
                      style={{ color: "#bf00ff" }}
                    >
                      {exp.company}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
                    >
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-xs rounded font-mono"
                          style={{
                            background: "rgba(191,0,255,0.08)",
                            border: "1px solid rgba(191,0,255,0.2)",
                            color: "#bf00ff",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
