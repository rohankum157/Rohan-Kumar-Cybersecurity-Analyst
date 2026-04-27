"use client"

import { motion } from "framer-motion"
import { Shield, Wrench, Code, Brain } from "lucide-react"

const skillCategories = [
  {
    icon: Shield,
    title: "Cybersecurity",
    skills: ["Forcepoint DLP", "DSPM", "CyberArk EPM", "Network Security", "Risk Analysis", "Insider Threat Prevention"],
  },
  {
    icon: Wrench,
    title: "Security Tools",
    skills: ["Burp Suite", "Kali Linux", "FSM", "SQL Server", "Linux Servers", "Wireshark"],
  },
  {
    icon: Code,
    title: "Programming",
    skills: ["Python", "C++", "Java", "SQL", "Shell", "PowerShell"],
  },
  {
    icon: Brain,
    title: "AI/ML",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "CNN", "VAE", "Anomaly Detection"],
  },
]

export function Skills() {
  return (
    <section className="relative py-24 px-8 md:px-12 md:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-[#00cc66] mb-4">03 — SKILLS</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light">Technical Arsenal</h2>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            whileHover={{ borderColor: "rgba(0,255,136,0.3)" }}
            className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 rounded-lg bg-[#00cc66]/10 flex items-center justify-center"
              >
                <category.icon className="w-5 h-5 text-[#00cc66]" />
              </motion.div>
              <h3 className="font-mono text-sm tracking-wider uppercase">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  whileHover={{ 
                    scale: 1.05, 
                    backgroundColor: "rgba(0,255,136,0.2)",
                    borderColor: "rgba(0,255,136,0.5)"
                  }}
                  className="px-3 py-1.5 text-xs font-mono tracking-wider border border-white/20 rounded-full text-muted-foreground transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
