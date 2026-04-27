"use client"

import { motion } from "framer-motion"
import { Award, CheckCircle } from "lucide-react"

const certifications = [
  { name: "Certified Forcepoint Cloud DLP", issuer: "Forcepoint" },
  { name: "Forcepoint DLP Administrator", issuer: "Forcepoint" },
  { name: "Forcepoint DLP for Cloud Email", issuer: "Forcepoint" },
  { name: "Forcepoint DSPM Professional", issuer: "Forcepoint" },
  { name: "Forcepoint DSPM Associate", issuer: "Forcepoint" },
  { name: "CyberArk Certified Pre-Sales Engineer EPM (CPE-EPM)", issuer: "CyberArk" },
  { name: "CCNAv7 Networking", issuer: "Cisco" },
  { name: "CCNAv7 Security", issuer: "Cisco" },
  { name: "CCNAv7 Automation", issuer: "Cisco" },
]

const achievements = [
  "Published research on malicious network traffic detection",
  "Improved user satisfaction by 40% in AI healthcare system",
  "Delivered multiple enterprise POCs for Fortune 500 clients",
  "Successfully implemented DLP solutions for major banks",
]

export function Certifications() {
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
        <p className="font-mono text-xs tracking-[0.3em] text-[#00cc66] mb-4">06 — CREDENTIALS</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light">Certifications & Achievements</h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Certifications Grid */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-[#00cc66]" />
            <h3 className="font-mono text-sm tracking-wider uppercase">Certifications</h3>
          </div>
          <div className="grid gap-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ 
                  borderColor: "rgba(0,255,136,0.4)",
                  backgroundColor: "rgba(0,255,136,0.05)"
                }}
                className="p-4 border border-white/10 rounded-lg flex items-center gap-4 transition-colors cursor-default"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
                  className="w-8 h-8 rounded-full bg-[#00cc66]/10 flex items-center justify-center flex-shrink-0"
                >
                  <CheckCircle className="w-4 h-4 text-[#00cc66]" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium">{cert.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-[#00cc66]" />
            <h3 className="font-mono text-sm tracking-wider uppercase">Achievements</h3>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm transition-all"
              >
                <div className="flex items-start gap-4">
                  <motion.span 
                    className="text-[#00cc66] font-mono text-2xl"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.span>
                  <p className="text-lg leading-relaxed">{achievement}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
