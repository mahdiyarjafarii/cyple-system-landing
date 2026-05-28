"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Brain } from "lucide-react"

function createSeededRandom(seed: number) {
  let t = seed
  return function random() {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const neuralNodes = (() => {
  const rand = createSeededRandom(1337)
  return [...Array(20)].map((_, i) => ({
    x: 100 + (i % 5) * 200 + rand() * 100,
    y: 100 + Math.floor(i / 5) * 150 + rand() * 50,
    delay: i * 0.2,
    size: 3 + rand() * 4,
  }))
})()

const aiCapabilities = [
  { title: "Predictive Forecasting", sector: "occupancy" },
  { title: "Anomaly Detection", sector: "safety" },
  { title: "Crowd Prediction", sector: "flow" },
  { title: "AI Recommendations", sector: "optimize" },
  { title: "Space Optimization", sector: "layout" },
  { title: "Pattern Recognition", sector: "trends" },
  { title: "Decision Support", sector: "ops" },
  { title: "Continuous Learning", sector: "ml" },
]

function NeuralNode({ x, y, delay, size = 4 }: { x: number; y: number; delay: number; size?: number }) {
  return (
    <motion.circle
      cx={x}
      cy={y}
      r={size}
      fill="url(#nodeGradient)"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: [0, 1.2, 1],
        opacity: [0, 1, 0.6]
      }}
      transition={{ 
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 3
      }}
    />
  )
}

export function AISection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 100 }
  const rotateX = useSpring(useTransform(mouseY, [0, dimensions.height], [5, -5]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [0, dimensions.width], [-5, 5]), springConfig)

  useEffect(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.offsetWidth,
        height: containerRef.current.offsetHeight
      })
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
  }

  return (
    <section 
      id="platform" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-background via-card/50 to-background"
    >
      {/* Neural network background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-30">
          <defs>
            <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(0, 180, 220)" />
              <stop offset="100%" stopColor="rgb(100, 200, 255)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Neural network nodes */}
          {neuralNodes.map((node, i) => (
            <NeuralNode 
              key={i}
              x={node.x}
              y={node.y}
              delay={node.delay}
              size={node.size}
            />
          ))}
          
          {/* Connection lines */}
          {[...Array(15)].map((_, i) => (
            <motion.line
              key={`line-${i}`}
              x1={100 + (i % 4) * 250}
              y1={100 + Math.floor(i / 4) * 200}
              x2={200 + ((i + 1) % 4) * 250}
              y2={150 + Math.floor((i + 1) / 4) * 200}
              stroke="url(#nodeGradient)"
              strokeWidth="1"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 2, delay: i * 0.1, repeat: Infinity, repeatType: "reverse" }}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Center brain visualization */}
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className="relative mb-20"
        >
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 mb-6">
                <Brain className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">AI Intelligence Layer</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                AI-Powered
                <span className="block text-primary">Space Intelligence</span>
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                Cyplesystem uses advanced AI to convert raw spatial data into predictive 
                and actionable intelligence.
              </p>
            </motion.div>

            {/* Right - 3D rotating cube visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex-1 flex items-center justify-center"
            >
              <div className="relative w-80 h-80">
                {/* Orbiting capabilities */}
                {aiCapabilities.slice(0, 6).map((cap, i) => {
                  const angle = (i / 6) * Math.PI * 2
                  const radius = 140
                  return (
                    <motion.div
                      key={cap.title}
                      className="absolute"
                      style={{
                        left: `calc(50% + ${Math.cos(angle) * radius}px - 50px)`,
                        top: `calc(50% + ${Math.sin(angle) * radius}px - 25px)`,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className="w-24 h-12 rounded-lg border border-primary/30 bg-card/80 backdrop-blur-sm flex items-center justify-center p-2">
                        <span className="text-xs font-medium text-center leading-tight">{cap.title}</span>
                      </div>
                    </motion.div>
                  )
                })}
                
                {/* Center brain icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        "0 0 20px rgba(0, 180, 220, 0.3)",
                        "0 0 60px rgba(0, 180, 220, 0.5)",
                        "0 0 20px rgba(0, 180, 220, 0.3)",
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-24 h-24 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center"
                  >
                    <Brain className="h-12 w-12 text-primary" />
                  </motion.div>
                </div>

                {/* Connecting lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {aiCapabilities.slice(0, 6).map((_, i) => {
                    const angle = (i / 6) * Math.PI * 2
                    const radius = 100
                    return (
                      <motion.line
                        key={i}
                        x1="50%"
                        y1="50%"
                        x2={`calc(50% + ${Math.cos(angle) * radius}px)`}
                        y2={`calc(50% + ${Math.sin(angle) * radius}px)`}
                        stroke="rgb(0, 180, 220)"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        transition={{ delay: i * 0.1 }}
                      />
                    )
                  })}
                </svg>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 px-8 py-6">
            <p className="text-xl font-medium">
              Cyplesystem doesn&apos;t just visualize space —{" "}
              <span className="text-primary">it understands and predicts it.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
