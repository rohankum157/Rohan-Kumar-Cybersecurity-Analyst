"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Mail, Linkedin, Github, Download } from "lucide-react"
import { CyberMatrix } from "./cyber-matrix"

export function Footer() {
  const [time, setTime] = useState("")
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, "0")
      const minutes = now.getMinutes().toString().padStart(2, "0")
      const seconds = now.getSeconds().toString().padStart(2, "0")
      setTime(`${hours}:${minutes}:${seconds}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer id="contact" className="relative">
      {/* Animated Background - Similar to Hero */}
      <div className="absolute inset-0 overflow-hidden h-[500px] pointer-events-none">
        <CyberMatrix />
        {/* Cyber grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,204,102,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,204,102,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
        {/* Gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
      </div>

      {/* Main CTA */}
      <motion.a
        href="mailto:rohankum157@gmail.com"
        data-cursor-hover
        className="relative block overflow-hidden z-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Curtain */}
        <motion.div
          className="absolute inset-0 bg-[#00cc66]"
          initial={{ y: "100%" }}
          animate={{ y: isHovered ? "0%" : "100%" }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Content */}
        <div className="relative py-16 md:py-24 px-8 md:px-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.div className="text-center md:text-left">
              <motion.h2
                className="font-sans text-4xl md:text-6xl lg:text-8xl font-light tracking-tight"
                animate={{
                  color: isHovered ? "#050505" : "#fafafa",
                }}
                transition={{ duration: 0.3 }}
              >
                {"Let's "}<span className="text-[#00cc66]" style={{ color: isHovered ? "#050505" : undefined }}>Connect</span>
              </motion.h2>
              <motion.p
                className="mt-4 font-mono text-sm tracking-wider"
                animate={{
                  color: isHovered ? "#050505" : "#a1a1aa",
                }}
                transition={{ duration: 0.3 }}
              >
                rohankum157@gmail.com
              </motion.p>
            </motion.div>

            <motion.div
              animate={{
                rotate: isHovered ? 45 : 0,
                color: isHovered ? "#050505" : "#fafafa",
              }}
              transition={{ duration: 0.3 }}
            >
              <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16" />
            </motion.div>
          </div>
        </div>
      </motion.a>

      {/* Download Resume Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 px-8 md:px-12 py-8 border-t border-white/10 flex justify-center"
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,204,102,0.3)" }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-8 py-4 border border-[#00cc66]/40 rounded-full font-mono text-sm tracking-widest uppercase bg-transparent backdrop-blur-sm hover:bg-[#00cc66] hover:text-black transition-colors duration-500"
        >
          <Download className="w-4 h-4" />
          Download Resume
        </motion.a>
      </motion.div>

      {/* Footer Info */}
      <div className="relative z-10 px-8 md:px-12 py-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Local Time */}
          <div className="font-mono text-xs tracking-widest text-muted-foreground">
            <span className="mr-2">LOCAL TIME</span>
            <span className="text-[#00cc66] tabular-nums">{time}</span>
          </div>

          {/* Links */}
          <div className="flex gap-6">
            <motion.a
              href="https://linkedin.com/in/rohankumar"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              whileHover={{ scale: 1.1, color: "#00cc66" }}
              className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-[#00cc66] transition-colors duration-300"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </motion.a>
            <motion.a
              href="https://github.com/rohankum157"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              whileHover={{ scale: 1.1, color: "#00cc66" }}
              className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-[#00cc66] transition-colors duration-300"
            >
              <Github className="w-4 h-4" />
              GitHub
            </motion.a>
            <motion.a
              href="mailto:rohankum157@gmail.com"
              data-cursor-hover
              whileHover={{ scale: 1.1, color: "#00cc66" }}
              className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground hover:text-[#00cc66] transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              Email
            </motion.a>
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} ROHAN KUMAR
          </p>
        </div>
      </div>

      {/* Floating particles decoration */}
      <motion.div
        className="absolute bottom-20 right-20 hidden lg:block pointer-events-none"
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <div className="w-20 h-20 border border-[#00cc66]/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <div className="w-3 h-3 bg-[#00cc66] rounded-full animate-pulse" />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-16 hidden lg:block pointer-events-none"
        animate={{ 
          y: [0, 10, 0],
          x: [0, -5, 0]
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="w-12 h-12 border border-[#00cc66]/10 rounded-full" />
      </motion.div>
    </footer>
  )
}
