"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { GraduationCap, Briefcase, Target, Shield } from "lucide-react"

const statements = [
  "Protecting enterprise data at scale.",
  "Building zero-trust architectures.",
  "Preventing insider threats.",
  "Securing cloud environments.",
  "Automating security workflows.",
]

const focusAreas = [
  { icon: Shield, title: "Forcepoint DLP", description: "Endpoint, Web, Cloud" },
  { icon: Target, title: "Forcepoint DSPM", description: "Data Security Posture" },
  { icon: Shield, title: "CyberArk EPM", description: "SaaS Privilege Management" },
  { icon: Shield, title: "Insider Threat", description: "Prevention & Detection" },
]

export function About() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"])
  const smoothX = useSpring(x, { stiffness: 100, damping: 30 })

  return (
    <section id="about" ref={containerRef} className="relative py-24 overflow-hidden md:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-8 md:px-12 mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-[#00cc66] mb-4">02 — ABOUT ME</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light mb-8">Security Engineer</h2>
        
        {/* Bio Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="w-5 h-5 text-[#00cc66]" />
              <span className="font-mono text-xs tracking-wider text-muted-foreground">EDUCATION</span>
            </div>
            <h3 className="font-sans text-xl mb-2">B.Tech Computer Science (AI/ML)</h3>
            <p className="text-muted-foreground">Manipal University Jaipur, 2025</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="w-5 h-5 text-[#00cc66]" />
              <span className="font-mono text-xs tracking-wider text-muted-foreground">CURRENT ROLE</span>
            </div>
            <h3 className="font-sans text-xl mb-2">Cybersecurity Analyst</h3>
            <p className="text-muted-foreground">Erasmith Technologies</p>
          </motion.div>
        </div>

        {/* Focus Areas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05, borderColor: "rgba(0,255,136,0.5)" }}
              className="p-4 border border-white/10 rounded-lg text-center transition-colors"
            >
              <area.icon className="w-6 h-6 text-[#00cc66] mx-auto mb-3" />
              <h4 className="font-mono text-xs tracking-wider mb-1">{area.title}</h4>
              <p className="text-xs text-muted-foreground">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Horizontal Scroll Container */}
      <div className="relative flex items-center overflow-hidden py-8 gap-0 h-24">
        <motion.div style={{ x: smoothX }} className="flex gap-16 md:gap-24 px-8 md:px-12 whitespace-nowrap">
          {statements.map((statement, index) => (
            <motion.p
              key={index}
              className="text-4xl md:text-6xl lg:text-7xl font-sans font-light tracking-tight text-white/90"
              style={{
                WebkitTextStroke: index % 2 === 0 ? "none" : "1px rgba(0,255,136,0.3)",
                color: index % 2 === 0 ? "inherit" : "transparent",
              }}
            >
              {statement}
            </motion.p>
          ))}
        </motion.div>
      </div>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mt-16 mx-8 md:mx-12 h-px bg-gradient-to-r from-transparent via-[#00cc66]/20 to-transparent origin-left"
      />
    </section>
  )
}
