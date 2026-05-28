"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { 
  Eye, Users, BarChart2, Map, Box, Bell, LayoutDashboard, Network, Gauge
} from "lucide-react"

const capabilities = [
  { icon: Eye, title: "Real-Time Visibility", description: "Live view across all environments", category: "Core" },
  { icon: Users, title: "Occupancy Intelligence", description: "Understand people flow", category: "Analytics" },
  { icon: BarChart2, title: "AI Behavioral Analytics", description: "ML-powered pattern analysis", category: "AI" },
  { icon: Map, title: "Heatmaps & Flow", description: "Visual space utilization", category: "Visualization" },
  { icon: Box, title: "Asset Awareness", description: "Track resource allocation", category: "Core" },
  { icon: Bell, title: "Smart Alerts", description: "Critical condition notifications", category: "Automation" },
  { icon: LayoutDashboard, title: "Command Centers", description: "Enterprise dashboards", category: "Visualization" },
  { icon: Network, title: "Decision Support", description: "AI-assisted operations", category: "AI" },
  { icon: Gauge, title: "Optimization Engine", description: "Continuous improvement", category: "Automation" },
]

const categories = ["All", "Core", "Analytics", "AI", "Visualization", "Automation"]

export function CapabilitiesSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const filteredCapabilities = activeCategory === "All" 
    ? capabilities 
    : capabilities.filter(c => c.category === activeCategory)

  return (
    <section id="capabilities" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Geometric background pattern */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(30deg, transparent 49%, rgba(0,180,220,0.3) 50%, transparent 51%),
              linear-gradient(-30deg, transparent 49%, rgba(0,180,220,0.3) 50%, transparent 51%)
            `,
            backgroundSize: '60px 100px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header with filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">
              Platform Capabilities
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Core <span className="text-primary">Capabilities</span>
            </h2>
          </motion.div>

          {/* Category filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeCategory === cat 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card/50 border border-border/50 hover:border-primary/30'}
                `}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Bento grid layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredCapabilities.map((capability, index) => {
            const isLarge = index === 0 || index === 4
            const isTall = index === 2
            
            return (
              <motion.div
                key={capability.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`
                  group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm
                  overflow-hidden transition-all duration-500 cursor-pointer
                  ${isLarge ? 'md:col-span-2' : ''}
                  ${isTall ? 'md:row-span-2' : ''}
                  ${hoveredIndex === index ? 'border-primary/50 bg-card/60 scale-[1.02]' : 'hover:border-primary/30'}
                `}
              >
                {/* Animated gradient background */}
                <div className={`
                  absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent
                  opacity-0 transition-opacity duration-500
                  ${hoveredIndex === index ? 'opacity-100' : ''}
                `} />

                {/* Animated corner accent */}
                <div className={`
                  absolute top-0 right-0 w-20 h-20 transition-all duration-500
                  ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}
                `}>
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-primary/20 to-transparent" />
                </div>

                <div className={`relative z-10 p-6 ${isTall ? 'h-full flex flex-col justify-between' : ''}`}>
                  {/* Category badge */}
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-primary/60 tracking-widest uppercase">
                      {capability.category}
                    </span>
                    <div className={`
                      w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center
                      transition-all duration-300
                      ${hoveredIndex === index ? 'bg-primary/20 scale-110' : ''}
                    `}>
                      <capability.icon className="h-4 w-4 text-primary" />
                    </div>
                  </div>

                  <div className={isTall ? 'mt-auto' : ''}>
                    <h3 className={`font-bold ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                      {capability.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">
                      {capability.description}
                    </p>
                  </div>

                  {/* Hover reveal additional content for large cards */}
                  {isLarge && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ 
                        opacity: hoveredIndex === index ? 1 : 0,
                        height: hoveredIndex === index ? 'auto' : 0
                      }}
                      className="mt-4 pt-4 border-t border-border/30 overflow-hidden"
                    >
                      <div className="flex items-center gap-2 text-sm text-primary">
                        <span>Learn more</span>
                        <span className="text-lg">&rarr;</span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Bottom border animation */}
                <div className={`
                  absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-cyan-400
                  transition-all duration-500
                  ${hoveredIndex === index ? 'w-full' : 'w-0'}
                `} />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
