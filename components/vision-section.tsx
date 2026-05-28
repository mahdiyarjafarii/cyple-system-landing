"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Sparkles, ArrowUpRight } from "lucide-react"

export function VisionSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Dramatic radial background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(0,180,220,0.1),transparent)]" />
        
        {/* Animated lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              left: 0,
              right: 0,
            }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              scaleX: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ scale, opacity }}
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8"
      >
        <div className="mx-auto max-w-5xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-6 py-3">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary tracking-wide">Our Vision for the Future</span>
            </div>
          </motion.div>

          {/* Main statement - cinematic typography */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              The Future of Buildings Is
            </h2>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mt-2">
              <span className="relative">
                <span className="text-primary">AI-Driven Intelligence</span>
                {/* Underline decoration */}
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <motion.path
                    d="M0,5 Q25,0 50,5 T100,5"
                    fill="none"
                    stroke="rgb(0, 180, 220)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>
            </h2>
          </motion.div>

          {/* Sub statement */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-12 text-xl lg:text-2xl text-muted-foreground text-center max-w-3xl mx-auto leading-relaxed"
          >
            Physical environments will operate like intelligent systems — 
            <span className="text-foreground font-medium"> adaptive</span>, 
            <span className="text-foreground font-medium"> predictive</span>, and 
            <span className="text-foreground font-medium"> self-optimizing</span>.
          </motion.p>

          {/* Final statement with dramatic reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 via-cyan-500/50 to-primary/50 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-500" />
              <div className="relative px-10 py-6 bg-card border border-primary/30 rounded-lg">
                <p className="text-2xl lg:text-3xl font-bold text-center">
                  Cyplesystem is building that future.
                </p>
                <div className="mt-4 flex items-center justify-center gap-2 text-primary">
                  <span className="text-sm font-medium">Join us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
