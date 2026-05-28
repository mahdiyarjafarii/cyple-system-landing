"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Eye, Brain, Zap, Activity, TrendingUp, Sparkles } from "lucide-react"

const capabilities = [
  { icon: Eye, title: "See", description: "Live activity across all environments", color: "from-cyan-500 to-blue-500" },
  { icon: Brain, title: "Understand", description: "Movement intelligence at a glance", color: "from-blue-500 to-violet-500" },
  { icon: Activity, title: "Detect", description: "Operational gaps in real time", color: "from-violet-500 to-purple-500" },
  { icon: Zap, title: "Automate", description: "Actions based on conditions", color: "from-purple-500 to-pink-500" },
  { icon: TrendingUp, title: "Optimize", description: "Continuous improvements", color: "from-pink-500 to-rose-500" },
  { icon: Sparkles, title: "Predict", description: "Future utilization patterns", color: "from-rose-500 to-orange-500" },
]

export function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section ref={containerRef} className="relative py-20 lg:py-28 overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0">
        <motion.div 
          style={{ y }}
          className="absolute inset-0 opacity-30"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Staggered header layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">
              The Solution
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Cyplesystem creates
              <span className="block text-primary">real-time intelligence</span>
              from physical space.
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-end"
          >
            <p className="text-xl text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-6">
              Transform raw spatial data into actionable operational insights. 
              One platform. Complete visibility. Predictive power.
            </p>
          </motion.div>
        </div>

        {/* Interactive hexagonal grid */}
        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                className="group relative"
              >
                <div className={`
                  relative aspect-square rounded-2xl border border-border/50 
                  bg-card/30 backdrop-blur-sm p-6 flex flex-col items-center justify-center
                  transition-all duration-500 cursor-pointer overflow-hidden
                  ${activeIndex === index ? 'border-primary/50 scale-105 z-10' : 'hover:border-primary/30'}
                `}>
                  {/* Gradient overlay on active */}
                  <div className={`
                    absolute inset-0 bg-gradient-to-br ${capability.color} opacity-0 
                    transition-opacity duration-500
                    ${activeIndex === index ? 'opacity-10' : 'group-hover:opacity-5'}
                  `} />
                  
                  {/* Animated ring */}
                  <div className={`
                    absolute inset-4 rounded-xl border-2 border-dashed border-primary/20
                    transition-all duration-700
                    ${activeIndex === index ? 'rotate-180 border-primary/40' : ''}
                  `} />
                  
                  <div className="relative z-10 text-center">
                    <capability.icon className={`
                      h-8 w-8 mx-auto mb-3 transition-all duration-300
                      ${activeIndex === index ? 'text-primary scale-110' : 'text-muted-foreground'}
                    `} />
                    <h3 className="text-lg font-bold">{capability.title}</h3>
                    <p className={`
                      mt-2 text-xs text-muted-foreground leading-relaxed
                      transition-all duration-300
                      ${activeIndex === index ? 'opacity-100' : 'opacity-70'}
                    `}>
                      {capability.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Connection lines visualization */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 hidden lg:block">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(0, 180, 220)" stopOpacity="0" />
                <stop offset="50%" stopColor="rgb(0, 180, 220)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="rgb(0, 180, 220)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  )
}
