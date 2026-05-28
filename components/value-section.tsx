"use client"

import { motion, useMotionValue, useTransform, animate } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { TrendingUp, Target, Shield, Zap, DollarSign, RefreshCw } from "lucide-react"

const outcomes = [
  { icon: TrendingUp, title: "Operational Efficiency", metric: 40, suffix: "%", description: "Average improvement" },
  { icon: Target, title: "Space Utilization", metric: 35, suffix: "%", description: "Better utilization" },
  { icon: Shield, title: "Safety Response", metric: 3, suffix: "x", description: "Faster detection" },
  { icon: Zap, title: "Decision Speed", metric: 10, suffix: "x", description: "Faster insights" },
  { icon: DollarSign, title: "Cost Reduction", metric: 25, suffix: "%", description: "Operational savings" },
  { icon: RefreshCw, title: "Uptime", metric: 99.9, suffix: "%", description: "Always-on intelligence" },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            const duration = 2000
            const start = Date.now()
            const tick = () => {
              const elapsed = Date.now() - start
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setDisplayValue(Number((value * eased).toFixed(value % 1 === 0 ? 0 : 1)))
              if (progress < 1) {
                requestAnimationFrame(tick)
              }
            }
            tick()
          }
        })
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  )
}

export function ValueSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,180,220,0.1),transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Split header design */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">
              Business Impact
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Turn Physical Space Into{" "}
              <span className="text-primary">Performance</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-end"
          >
            <p className="text-xl text-muted-foreground leading-relaxed">
              Measurable business outcomes from space intelligence. Real metrics from real deployments.
            </p>
          </motion.div>
        </div>

        {/* Metrics grid with dramatic cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {outcomes.map((outcome, index) => (
            <motion.div
              key={outcome.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                group relative rounded-2xl overflow-hidden cursor-pointer
                ${index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}
              `}
            >
              <div className={`
                relative h-full border border-border/50 rounded-2xl bg-card/30 backdrop-blur-sm
                transition-all duration-500
                ${hoveredIndex === index ? 'border-primary/50 bg-card/60' : ''}
                ${index === 0 ? 'p-10' : 'p-6'}
              `}>
                {/* Animated background glow */}
                <div className={`
                  absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent
                  opacity-0 transition-opacity duration-500
                  ${hoveredIndex === index ? 'opacity-100' : ''}
                `} />

                {/* Large metric number */}
                <div className="relative z-10">
                  <div className={`
                    font-bold text-primary transition-all duration-300
                    ${index === 0 ? 'text-7xl lg:text-9xl' : 'text-4xl lg:text-5xl'}
                    ${hoveredIndex === index ? 'scale-105' : ''}
                  `}>
                    <AnimatedCounter value={outcome.metric} suffix={outcome.suffix} />
                  </div>
                  
                  <div className={`mt-4 ${index === 0 ? 'mt-8' : ''}`}>
                    <h3 className={`font-semibold ${index === 0 ? 'text-2xl' : 'text-lg'}`}>
                      {outcome.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground text-sm">{outcome.description}</p>
                  </div>

                  {/* Icon */}
                  <div className={`
                    absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10
                    flex items-center justify-center transition-all duration-300
                    ${hoveredIndex === index ? 'bg-primary/20 scale-110' : ''}
                  `}>
                    <outcome.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>

                {/* Progress bar for featured metric */}
                {index === 0 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-cyan-400 to-primary origin-left"
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
