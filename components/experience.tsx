"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Cybersecurity Analyst",
    company: "Erasmith Technologies",
    period: "2025 — Present",
    description: [
      "Implemented and tuned Forcepoint DLP policies across endpoint, web, and cloud environments",
      "Reduced false positives by 40% and improved incident triage workflows",
      "Administered CyberArk EPM with JIT policies, Trusted Sources, and application control",
      "Deployed enterprise-grade security solutions for Fortune 500 clients",
    ],
  },
  {
    title: "Machine Learning Engineer",
    company: "Swift Safe Remote",
    period: "2024",
    description: [
      "Built malware detection system using CNN + hash-based detection with 95% accuracy",
      "Implemented VAE for anomaly detection achieving 91% accuracy on threat identification",
      "Developed real-time threat classification pipeline for network traffic analysis",
    ],
  },
  {
    title: "Cybersecurity Intern",
    company: "Taaz Infotech",
    period: "2023",
    description: [
      "Performed penetration testing including XSS, SQL injection, and CSRF vulnerabilities",
      "Conducted vulnerability assessments on multiple enterprise applications",
      "Created comprehensive security reports and remediation guidelines",
    ],
  },
]

export function Experience() {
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
        <p className="font-mono text-xs tracking-[0.3em] text-[#00cc66] mb-4">04 — EXPERIENCE</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light">Career Timeline</h2>
      </motion.div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#00cc66]/50 via-white/20 to-transparent" />

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.title + exp.company}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative pl-8 md:pl-20 pb-12 last:pb-0"
          >
            {/* Timeline Dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
              className="absolute left-0 md:left-8 -translate-x-1/2 w-3 h-3 rounded-full bg-[#00cc66] border-2 border-background"
            />

            {/* Content Card */}
            <motion.div
              whileHover={{ borderColor: "rgba(0,255,136,0.3)", x: 5 }}
              className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-sans text-xl md:text-2xl">{exp.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Briefcase className="w-4 h-4 text-[#00cc66]" />
                    <span className="text-muted-foreground">{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="font-mono text-xs tracking-wider">{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.15 + i * 0.05 }}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="text-[#00cc66] mt-1">{">"}</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
