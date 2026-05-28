"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

export function HeatmapVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    // Grid configuration
    const gridSize = 20
    const cols = Math.ceil(width / gridSize)
    const rows = Math.ceil(height / gridSize)

    // Activity nodes (hotspots)
    const nodes: { x: number; y: number; intensity: number; vx: number; vy: number }[] = []
    for (let i = 0; i < 8; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        intensity: 0.5 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      })
    }

    // Flow particles
    const particles: { x: number; y: number; vx: number; vy: number; life: number }[] = []
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: Math.random(),
      })
    }

    let animationId: number

    const animate = () => {
      ctx.fillStyle = "rgba(8, 10, 20, 0.15)"
      ctx.fillRect(0, 0, width, height)

      // Update and draw nodes
      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1

        node.x = Math.max(0, Math.min(width, node.x))
        node.y = Math.max(0, Math.min(height, node.y))
      })

      // Draw heatmap grid
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const cellX = i * gridSize
          const cellY = j * gridSize

          let totalIntensity = 0
          nodes.forEach((node) => {
            const dist = Math.sqrt(Math.pow(cellX - node.x, 2) + Math.pow(cellY - node.y, 2))
            const influence = Math.max(0, 1 - dist / 200) * node.intensity
            totalIntensity += influence
          })

          if (totalIntensity > 0.05) {
            const hue = 190 - totalIntensity * 30
            const alpha = Math.min(0.6, totalIntensity * 0.5)
            ctx.fillStyle = `hsla(${hue}, 100%, 50%, ${alpha})`
            ctx.fillRect(cellX, cellY, gridSize - 1, gridSize - 1)
          }
        }
      }

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life -= 0.005

        if (particle.life <= 0 || particle.x < 0 || particle.x > width || particle.y < 0 || particle.y > height) {
          particle.x = Math.random() * width
          particle.y = Math.random() * height
          particle.life = 1
        }

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 220, 255, ${particle.life * 0.6})`
        ctx.fill()
      })

      // Draw grid lines
      ctx.strokeStyle = "rgba(0, 180, 220, 0.08)"
      ctx.lineWidth = 0.5
      for (let i = 0; i <= cols; i++) {
        ctx.beginPath()
        ctx.moveTo(i * gridSize, 0)
        ctx.lineTo(i * gridSize, height)
        ctx.stroke()
      }
      for (let j = 0; j <= rows; j++) {
        ctx.beginPath()
        ctx.moveTo(0, j * gridSize)
        ctx.lineTo(width, j * gridSize)
        ctx.stroke()
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        width={1200}
        height={800}
        className="w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
    </motion.div>
  )
}
