"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"

type ProjectCategory = "all" | "dlp" | "cyberark" | "ai"

const projects = [
  {
    title: "Canara Bank DLP",
    tags: ["Forcepoint DLP", "On-Prem", "Banking"],
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
    year: "2025",
    category: "dlp" as const,
    description: "End-to-end DLP deployment: DB servers, FSM integration, policy deployment",
  },
  {
    title: "HSBC Data Security",
    tags: ["Forcepoint DLP", "Enterprise", "Cloud"],
    image: "/futuristic-data-dashboard-dark-minimal.jpg",
    year: "2025",
    category: "dlp" as const,
    description: "Comprehensive data protection across endpoint, web, and cloud",
  },
  {
    title: "Encora EPM",
    tags: ["CyberArk EPM", "JIT Access", "Endpoint"],
    image: "/abstract-memory-storage-visualization.jpg",
    year: "2024",
    category: "cyberark" as const,
    description: "Implemented JIT access, privilege control, endpoint security",
  },
  {
    title: "CoinDCX Security",
    tags: ["CyberArk EPM", "Crypto", "Zero Trust"],
    image: "/sound-wave-visualization-dark-theme.jpg",
    year: "2024",
    category: "cyberark" as const,
    description: "Zero-trust architecture for cryptocurrency exchange platform",
  },
  {
    title: "Malware Detection AI",
    tags: ["CNN", "VAE", "Python"],
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
    year: "2024",
    category: "ai" as const,
    description: "CNN + VAE based malware detection with 91% accuracy",
  },
  {
    title: "Sony POC",
    tags: ["Forcepoint DLP", "Cloud", "POC"],
    image: "/futuristic-data-dashboard-dark-minimal.jpg",
    year: "2024",
    category: "dlp" as const,
    description: "Demonstrated Forcepoint DLP Cloud + On-Prem capabilities",
  },
]

const filterOptions: { label: string; value: ProjectCategory }[] = [
  { label: "All Projects", value: "all" },
  { label: "DLP", value: "dlp" },
  { label: "CyberArk", value: "cyberark" },
  { label: "AI/ML", value: "ai" },
]

export function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all")

  const filteredProjects = projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter
  )

  return (
    <section id="works" className="relative py-24 px-8 md:px-12 md:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-12"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-[#00cc66] mb-4">05 — SELECTED WORKS</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light">Project Portfolio</h2>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap gap-3 mb-12"
      >
        {filterOptions.map((option) => (
          <motion.button
            key={option.value}
            onClick={() => setActiveFilter(option.value)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 font-mono text-xs tracking-wider border rounded-full transition-all duration-300 ${
              activeFilter === option.value
                ? "bg-[#00cc66] text-black border-[#00cc66]"
                : "border-white/20 text-muted-foreground hover:border-[#00cc66]/50"
            }`}
          >
            {option.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Projects List */}
      <div className="relative">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            layout
            className="relative border-t border-white/10 py-8 md:py-12"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <a
              href="#"
              data-cursor-hover
              className="group flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Year */}
              <span className="font-mono text-xs text-[#00cc66] tracking-widest order-1 md:order-none">
                {project.year}
              </span>

              {/* Title & Description */}
              <motion.div
                className="flex-1"
                animate={{
                  x: hoveredIndex === index ? 20 : 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <h3 className="font-sans text-3xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-[#00cc66] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-md">{project.description}</p>
              </motion.div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap order-2 md:order-none">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          </motion.div>
        ))}


      </div>

      {/* Bottom Border */}
      <div className="border-t border-white/10" />
    </section>
  )
}
