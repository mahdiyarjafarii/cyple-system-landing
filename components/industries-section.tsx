"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Building2, Hospital, Store, Plane, Factory, ArrowRight } from "lucide-react"

const industries = [
  {
    icon: Building2,
    title: "Enterprise Workplaces",
    tagline: "Smart offices, smarter operations",
    points: ["Hybrid work optimization", "Space efficiency", "Employee experience"],
    stat: "40%",
    statLabel: "space savings",
    color: "from-blue-500/20 to-cyan-500/20",
    accentColor: "blue",
  },
  {
    icon: Hospital,
    title: "Healthcare Systems",
    tagline: "Where every second counts",
    points: ["Safety & emergency response", "Real-time asset tracking", "Hospital operations"],
    stat: "3x",
    statLabel: "faster response",
    color: "from-emerald-500/20 to-teal-500/20",
    accentColor: "emerald",
  },
  {
    icon: Store,
    title: "Retail & Commercial",
    tagline: "Understand your customers",
    points: ["Real-time customer movement", "Layout optimization", "Conversion intelligence"],
    stat: "25%",
    statLabel: "revenue lift",
    color: "from-orange-500/20 to-amber-500/20",
    accentColor: "orange",
  },
  {
    icon: Plane,
    title: "Airports & Transportation",
    tagline: "Move millions seamlessly",
    points: ["Crowd flow management", "Safety & efficiency", "Congestion reduction"],
    stat: "50%",
    statLabel: "less delays",
    color: "from-violet-500/20 to-purple-500/20",
    accentColor: "violet",
  },
  {
    icon: Factory,
    title: "Industrial & Infrastructure",
    tagline: "Critical operations, covered",
    points: ["Workforce safety", "Operational flow", "Instant anomaly detection"],
    stat: "90%",
    statLabel: "risk reduction",
    color: "from-rose-500/20 to-pink-500/20",
    accentColor: "rose",
  },
]

export function IndustriesSection() {
  const [activeIndustry, setActiveIndustry] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const x = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section 
      id="industries" 
      ref={containerRef}
      className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-card/30 via-background to-card/30"
    >
      {/* Animated background shapes */}
      <motion.div style={{ x }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">
            Industry Solutions
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Built for <span className="text-primary">Complex</span>
            <br />Physical Environments
          </h2>
        </motion.div>

        {/* Interactive industry selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left side - industry tabs */}
          <div className="lg:col-span-4 space-y-2">
            {industries.map((industry, index) => (
              <motion.button
                key={industry.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setActiveIndustry(index)}
                className={`
                  w-full text-left p-5 rounded-xl border transition-all duration-500
                  ${activeIndustry === index 
                    ? 'border-primary/50 bg-primary/10' 
                    : 'border-border/30 bg-card/30 hover:border-primary/30'}
                `}
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300
                    ${activeIndustry === index ? 'bg-primary/20' : 'bg-card'}
                  `}>
                    <industry.icon className={`h-6 w-6 ${activeIndustry === index ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold transition-colors ${activeIndustry === index ? 'text-primary' : ''}`}>
                      {industry.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{industry.tagline}</p>
                  </div>
                  <ArrowRight className={`
                    h-5 w-5 transition-all duration-300
                    ${activeIndustry === index ? 'text-primary translate-x-1 opacity-100' : 'opacity-0'}
                  `} />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right side - active industry detail */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeIndustry}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`
                relative rounded-2xl border border-border/50 overflow-hidden h-full min-h-[400px]
                bg-gradient-to-br ${industries[activeIndustry].color}
              `}
            >
              {/* Large background icon */}
              <div className="absolute -right-10 -bottom-10 opacity-5">
                {(() => {
                  const Icon = industries[activeIndustry].icon
                  return <Icon className="w-80 h-80" />
                })()}
              </div>

              <div className="relative z-10 p-8 lg:p-12 h-full flex flex-col">
                {/* Industry header */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <span className="text-xs font-mono text-primary/60 tracking-widest uppercase">
                      Industry {String(activeIndustry + 1).padStart(2, '0')}/05
                    </span>
                    <h3 className="text-3xl lg:text-4xl font-bold mt-2">
                      {industries[activeIndustry].title}
                    </h3>
                    <p className="text-muted-foreground mt-2 text-lg">
                      {industries[activeIndustry].tagline}
                    </p>
                  </div>
                  
                  {/* Stat badge */}
                  <div className="text-right">
                    <div className="text-4xl lg:text-5xl font-bold text-primary">
                      {industries[activeIndustry].stat}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {industries[activeIndustry].statLabel}
                    </div>
                  </div>
                </div>

                {/* Points */}
                <div className="flex-1">
                  <ul className="space-y-4">
                    {industries[activeIndustry].points.map((point, i) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className="flex items-center gap-4"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-lg">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8 inline-flex items-center gap-2 text-primary font-medium"
                >
                  <span>Explore {industries[activeIndustry].title.split(' ')[0]} Solutions</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
