"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const painPoints = [
  { number: "01", title: "No real-time visibility", highlight: "Operating blind" },
  { number: "02", title: "Fragmented systems", highlight: "No unified layer" },
  { number: "03", title: "Inefficient utilization", highlight: "Hidden waste" },
  { number: "04", title: "Reactive decisions", highlight: "Always behind" },
]

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1])

  return (
    <section ref={containerRef} className="relative py-20 lg:py-28 overflow-hidden">
      {/* Dramatic diagonal split background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 via-transparent to-transparent" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              rgba(239, 68, 68, 0.03) 40px,
              rgba(239, 68, 68, 0.03) 80px
            )`
          }}
        />
      </div>

      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8"
      >
        {/* Large typography header */}
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-destructive/80 font-mono text-sm tracking-[0.3em] uppercase mb-4"
          >
            The Problem
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-none"
          >
            Your infrastructure
            <br />
            <span className="text-muted-foreground/40">is smart.</span>
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-none mt-2"
          >
            Your operations
            <br />
            <span className="text-destructive">are not.</span>
          </motion.h2>
        </div>

        {/* Horizontal scrolling pain points */}
        <div className="relative">
          <div className="flex flex-col lg:flex-row gap-0">
            {painPoints.map((point, index) => (
              <motion.div
                key={point.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="group relative flex-1 border-l border-border/30 first:border-l-0 lg:first:border-l"
              >
                <div className="p-8 lg:p-12">
                  <span className="text-7xl lg:text-9xl font-bold text-foreground/5 absolute top-4 right-4 select-none">
                    {point.number}
                  </span>
                  <div className="relative z-10">
                    <span className="text-xs font-mono text-destructive/60 tracking-widest">
                      PAIN POINT {point.number}
                    </span>
                    <h3 className="mt-4 text-xl lg:text-2xl font-semibold">{point.title}</h3>
                    <p className="mt-2 text-destructive font-medium">{point.highlight}</p>
                  </div>
                </div>
                {/* Animated line on hover */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-destructive/50 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 flex items-center gap-6"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-destructive/30 to-transparent" />
          <p className="text-lg text-muted-foreground font-light italic">
            Enterprises are operating blind inside their own environments.
          </p>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-destructive/30 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
