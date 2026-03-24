"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { skills } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";

interface SkillBarProps {
  name: string;
  level: number;
  color: string;
  index: number;
}

function SkillBar({ name, level, color, index }: SkillBarProps) {
  const { theme } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-2">
        <span
          className="text-sm font-mono"
          style={{ color: theme === "dark" ? "#e2e8f0" : "#0f0f1a" }}
        >
          {name}
        </span>
        <span className="text-xs font-mono" style={{ color }}>
          {level}%
        </span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{
          background: theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)",
        }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 1, delay: index * 0.06 + 0.2, ease: "easeOut" }}
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 8px ${color}80`,
          }}
        />
      </div>
    </motion.div>
  );
}

interface SkillCategoryProps {
  category: (typeof skills)[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function SkillCategory({ category, isOpen, onToggle, index }: SkillCategoryProps) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="cyber-card rounded-2xl overflow-hidden"
    >
      {/* Header / Toggle */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 cursor-pointer text-left group"
      >
        <div className="flex items-center gap-4">
          <div
            className="text-2xl w-12 h-12 flex items-center justify-center rounded-xl"
            style={{
              background: `${category.color}15`,
              border: `1px solid ${category.color}30`,
            }}
          >
            {category.icon}
          </div>
          <div>
            <h3
              className={`font-bold text-base ${
                theme === "dark" ? "text-white" : "text-slate-900"
              }`}
            >
              {category.category}
            </h3>
            <p
              className="text-xs font-mono mt-0.5"
              style={{ color: category.color }}
            >
              {category.items.length} skills
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ color: category.color }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>

      {/* Dropdown content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className="px-6 pb-6 pt-2 border-t"
              style={{ borderColor: `${category.color}20` }}
            >
              {category.items.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={category.color}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Skills() {
  const { theme } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="skills" className="py-24 relative">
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
            style={{ color: "#39ff14" }}
          >
            03 / Skills
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black mb-4 ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Technical Arsenal
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded mb-4"
            style={{ background: "linear-gradient(90deg, #39ff14, #00f5ff)" }}
          />
          <p
            className="text-base max-w-lg mx-auto"
            style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
          >
            Click on a category to explore my skills and proficiency levels
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((cat, i) => (
            <SkillCategory
              key={cat.category}
              category={cat}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              index={i}
            />
          ))}
        </div>

        {/* Tech Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <h3
            className={`text-xl font-bold mb-8 ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Tech at a Glance
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Python", "PyTorch", "TensorFlow", "OpenAI API", "Gradio",
              "OpenCV", "dlib", "Stable Diffusion", "NLP", "GANs",
              "Next.js", "TypeScript", "LLMs", "ONNX", "Jupyter",
              "Git", "Vercel", "Computer Vision", "FastAPI", "SQLite",
            ].map((tech, i) => {
              const colors = ["#00f5ff", "#bf00ff", "#ff6b35", "#39ff14"];
              const color = colors[i % colors.length];
              return (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 rounded-full text-sm font-mono cursor-default"
                  style={{
                    background: `${color}08`,
                    border: `1px solid ${color}25`,
                    color: color,
                  }}
                >
                  {tech}
                </motion.span>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
