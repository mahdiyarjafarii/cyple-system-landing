"use client"

import { motion } from "framer-motion"
import { X, Check, Sparkles } from "lucide-react"

const isNot = [
  "A reporting system",
  "A visualization dashboard", 
  "A monitoring add-on",
  "Another analytics tool",
]

const is = [
  "A real-time AI-powered intelligence layer",
  "Predictive operational infrastructure",
  "Enterprise-grade decision support",
  "Your competitive advantage",
]

export function DifferentiationSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Dramatic diagonal split */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-muted/50 via-transparent to-transparent" />
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(239,68,68,0.03) 0%, transparent 50%, rgba(0,180,220,0.03) 50%, transparent 100%)`
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
            Not a Tool.
            <br />
            Not a Dashboard.
          </h2>
          <p className="mt-6 text-2xl lg:text-3xl font-bold text-primary">
            A New Intelligence Layer.
          </p>
        </motion.div>

        {/* VS comparison */}
        <div className="relative">
          {/* Center VS badge */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="w-20 h-20 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-xl"
            >
              <span className="text-2xl font-bold text-primary">VS</span>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
            {/* Cyplesystem is NOT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="lg:pr-16 h-full">
                <div className="h-full rounded-2xl lg:rounded-r-none border border-border/50 bg-card/30 p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                      <X className="h-6 w-6 text-destructive" />
                    </div>
                    <h3 className="text-2xl font-bold text-muted-foreground">Cyplesystem is NOT</h3>
                  </div>
                  
                  <ul className="space-y-6">
                    {isNot.map((item, index) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                          <X className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <span className="text-lg text-muted-foreground line-through decoration-muted-foreground/30">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Cyplesystem IS */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="lg:pl-16 h-full">
                <div className="h-full rounded-2xl lg:rounded-l-none border border-primary/30 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary">Cyplesystem IS</h3>
                  </div>
                  
                  <ul className="space-y-6">
                    {is.map((item, index) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 group"
                      >
                        <motion.div 
                          className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0"
                          whileHover={{ scale: 1.1, backgroundColor: "rgba(0,180,220,0.3)" }}
                        >
                          <Check className="h-4 w-4 text-primary" />
                        </motion.div>
                        <span className="text-lg font-medium group-hover:text-primary transition-colors">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
