"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { SentientSphere } from "./sentient-sphere"
import { Shield, Lock } from "lucide-react"

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#050505]">
      {/* Matrix-style animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <SentientSphere />
        {/* Cyber grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,136,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,136,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Typography Overlay */}
      <motion.div style={{ opacity, scale }} className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12 md:px-12 md:py-20">
        {/* Top Left - Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div 
            className="flex items-center gap-2 mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Shield className="w-4 h-4 text-[#00cc66]" />
            <p className="font-mono text-xs tracking-[0.3em] text-[#00cc66]">CYBERSECURITY ANALYST</p>
          </motion.div>
          <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-balance">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              ROHAN
            </motion.span>
            <br />
            <motion.span 
              className="text-[#00cc66]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              KUMAR
            </motion.span>
          </h1>
        </motion.div>

        {/* Center CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col md:flex-row gap-4"
        >
          <motion.button
            data-cursor-hover
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,255,136,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("#works")}
            className="relative px-8 py-4 border border-[#00cc66]/40 rounded-full font-mono text-sm tracking-widest uppercase bg-transparent backdrop-blur-sm hover:bg-[#00cc66] hover:text-black transition-colors duration-500"
          >
            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              View Projects
            </span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#00cc66] rounded-full animate-pulse" />
          </motion.button>
          <motion.button
            data-cursor-hover
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("#contact")}
            className="px-8 py-4 border border-white/20 rounded-full font-mono text-sm tracking-widest uppercase bg-transparent backdrop-blur-sm hover:bg-white hover:text-black transition-colors duration-500"
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Bottom Right - Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="self-end text-right max-w-xl"
        >
          <motion.div 
            className="flex items-center justify-end gap-2 mb-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground">DLP ENGINEER</p>
          </motion.div>
          <motion.p 
            className="font-sans text-lg md:text-xl text-muted-foreground leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Specializing in Data Loss Prevention, Endpoint Privilege Management, and DSPM. 
            Expert in deploying enterprise-grade Forcepoint and CyberArk solutions.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-widest text-[#00cc66] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#00cc66]/50 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Floating security icons */}
      <motion.div
        className="absolute top-20 right-20 hidden lg:block"
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <div className="w-16 h-16 border border-[#00cc66]/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <Shield className="w-8 h-8 text-[#00cc66]/40" />
        </div>
      </motion.div>
    </section>
  )
}
