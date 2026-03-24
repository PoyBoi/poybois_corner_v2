"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/lib/icons";
import { projects } from "@/lib/data";
import { useTheme } from "@/lib/ThemeContext";

export default function Projects() {
  const { theme } = useTheme();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + projects.length) % projects.length);
  }, []);

  const project = projects[current];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="projects" className="py-24 relative">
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
            style={{ color: "#bf00ff" }}
          >
            02 / Projects
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black mb-4 ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}
          >
            Featured Work
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded"
            style={{ background: "linear-gradient(90deg, #bf00ff, #00f5ff)" }}
          />
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Main Card */}
          <div
            className="relative overflow-hidden rounded-3xl min-h-[520px]"
            style={{
              border: `1px solid ${project.color}33`,
              boxShadow: `0 0 60px ${project.color}20`,
            }}
          >
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
                  style={{ background: theme === "dark" ? undefined : `linear-gradient(135deg, ${project.color}10, ${project.color}05)` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: theme === "dark" ? "rgba(10,10,15,0.7)" : "rgba(255,255,255,0.85)" }}
                />
                <div className="absolute inset-0 cyber-grid opacity-20" />

                {/* Content */}
                <div className="relative z-10 p-8 md:p-14 h-full flex flex-col justify-between min-h-[520px]">
                  <div>
                    {/* Icon + Index */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <span className="text-5xl mb-4 block">{project.icon}</span>
                        <div
                          className="text-xs font-mono tracking-widest mb-2"
                          style={{ color: project.color }}
                        >
                          PROJECT {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                        </div>
                      </div>
                      {project.stars > 0 && (
                        <div
                          className="flex items-center gap-1 px-3 py-1 rounded-full text-sm"
                          style={{
                            background: `${project.color}15`,
                            border: `1px solid ${project.color}40`,
                            color: project.color,
                          }}
                        >
                          <Star size={14} fill="currentColor" />
                          <span className="font-bold">{project.stars}</span>
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-4xl md:text-5xl font-black mb-2 ${
                        theme === "dark" ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-sm font-mono mb-4"
                      style={{ color: project.color }}
                    >
                      {project.subtitle}
                    </p>
                    <p
                      className="text-base md:text-lg leading-relaxed max-w-2xl mb-6"
                      style={{ color: theme === "dark" ? "#94a3b8" : "#475569" }}
                    >
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs font-mono rounded-full"
                          style={{
                            background: `${project.color}10`,
                            border: `1px solid ${project.color}30`,
                            color: project.color,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
                      style={{
                        background: `${project.color}20`,
                        border: `1px solid ${project.color}50`,
                        color: project.color,
                      }}
                    >
                      <GithubIcon size={16} />
                      View on GitHub
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-sm font-mono"
                      style={{ color: theme === "dark" ? "#64748b" : "#94a3b8" }}
                    >
                      <ExternalLink size={14} />
                      Open Project
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Prev */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(-1)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-mono cursor-pointer"
              style={{
                borderColor: "rgba(0,245,255,0.3)",
                background: "rgba(0,245,255,0.05)",
                color: "#00f5ff",
              }}
            >
              <ChevronLeft size={16} />
              PREV
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-3">
              {projects.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className="cursor-pointer transition-all duration-300"
                  style={{
                    width: i === current ? "2rem" : "0.5rem",
                    height: "0.5rem",
                    borderRadius: "0.25rem",
                    background: i === current ? projects[i].color : "rgba(148,163,184,0.3)",
                    boxShadow: i === current ? `0 0 10px ${projects[i].color}` : "none",
                  }}
                />
              ))}
            </div>

            {/* Next */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(1)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-mono cursor-pointer"
              style={{
                borderColor: "rgba(191,0,255,0.3)",
                background: "rgba(191,0,255,0.05)",
                color: "#bf00ff",
              }}
            >
              NEXT
              <ChevronRight size={16} />
            </motion.button>
          </div>

          {/* Project thumbnails */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
          >
            {projects.map((p, i) => (
              <motion.button
                key={p.id}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className="cyber-card rounded-xl p-4 text-left cursor-pointer border-2 transition-all duration-300"
                style={{
                  borderColor: i === current ? p.color : "transparent",
                  boxShadow: i === current ? `0 0 20px ${p.color}30` : "none",
                }}
              >
                <div className="text-2xl mb-2">{p.icon}</div>
                <div
                  className={`text-sm font-bold mb-1 ${
                    theme === "dark" ? "text-white" : "text-slate-900"
                  }`}
                >
                  {p.title}
                </div>
                <div
                  className="text-xs font-mono"
                  style={{ color: p.color }}
                >
                  {p.tech[0]} · {p.tech[1]}
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
