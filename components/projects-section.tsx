"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowUpRight, Play, Smartphone, Globe, Cpu, Layers } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "SmartHub Enterprise",
    category: "Enterprise App",
    description: "Complete workplace management platform with real-time occupancy tracking",
    icon: Layers,
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    metrics: { users: "50K+", uptime: "99.9%" },
    gradient: "from-blue-500/20 to-cyan-500/20",
    featured: true,
  },
  {
    id: 2,
    title: "FlowTrack Mobile",
    category: "Mobile App",
    description: "iOS/Android app for on-the-go space analytics and notifications",
    icon: Smartphone,
    tech: ["React Native", "Firebase", "GraphQL"],
    metrics: { downloads: "100K+", rating: "4.8" },
    gradient: "from-violet-500/20 to-purple-500/20",
    featured: false,
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    category: "Web Platform",
    description: "Real-time heatmaps and AI-powered insights dashboard",
    icon: Globe,
    tech: ["Next.js", "D3.js", "TensorFlow"],
    metrics: { queries: "1M+/day", latency: "<100ms" },
    gradient: "from-emerald-500/20 to-teal-500/20",
    featured: false,
  },
  {
    id: 4,
    title: "Edge AI Module",
    category: "AI/ML Solution",
    description: "On-device processing for privacy-first spatial intelligence",
    icon: Cpu,
    tech: ["Python", "PyTorch", "Edge Computing"],
    metrics: { accuracy: "99.2%", fps: "60+" },
    gradient: "from-orange-500/20 to-amber-500/20",
    featured: false,
  },
]

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300b4dc' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">
              Our Work
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Products We&apos;ve <span className="text-primary">Built</span>
            </h2>
            <p className="mt-4 text-xl text-muted-foreground max-w-xl">
              A showcase of enterprise-grade applications and platforms powering spatial intelligence.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <button className="group flex items-center gap-2 text-primary font-medium">
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </motion.div>
        </div>

        {/* Projects grid - Bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`
                group relative rounded-2xl overflow-hidden cursor-pointer
                ${project.featured ? 'lg:col-span-2 lg:row-span-2' : ''}
              `}
            >
              <div className={`
                relative h-full min-h-[280px] border border-border/50 rounded-2xl
                bg-gradient-to-br ${project.gradient} backdrop-blur-sm
                transition-all duration-500
                ${hoveredId === project.id ? 'border-primary/50 scale-[1.02]' : 'hover:border-primary/30'}
                ${project.featured ? 'min-h-[400px]' : ''}
              `}>
                {/* Background icon */}
                <div className="absolute -right-8 -bottom-8 opacity-5">
                  <project.icon className={`${project.featured ? 'w-64 h-64' : 'w-40 h-40'}`} />
                </div>
                
                {/* Content */}
                <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-auto">
                    <div>
                      <span className="text-xs font-mono text-primary/60 tracking-widest uppercase">
                        {project.category}
                      </span>
                      <h3 className={`font-bold mt-2 ${project.featured ? 'text-3xl lg:text-4xl' : 'text-xl'}`}>
                        {project.title}
                      </h3>
                    </div>
                    
                    <motion.div
                      animate={{ 
                        rotate: hoveredId === project.id ? 45 : 0,
                        scale: hoveredId === project.id ? 1.1 : 1
                      }}
                      className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
                    >
                      <ArrowUpRight className="h-5 w-5 text-primary" />
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className={`text-muted-foreground mt-4 ${project.featured ? 'text-lg' : 'text-sm'}`}>
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-card/50 border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className="mt-auto pt-6 flex gap-6 border-t border-border/30">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key}>
                        <div className="text-xl font-bold text-primary">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Play button for featured */}
                  {project.featured && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ 
                        opacity: hoveredId === project.id ? 1 : 0,
                        scale: hoveredId === project.id ? 1 : 0.8
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center">
                        <Play className="h-6 w-6 text-primary ml-1" />
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Bottom border animation */}
                <div className={`
                  absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-cyan-400
                  transition-all duration-500
                  ${hoveredId === project.id ? 'w-full' : 'w-0'}
                `} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: "Projects Delivered", value: "50+" },
            { label: "Enterprise Clients", value: "30+" },
            { label: "Countries", value: "12" },
            { label: "Team Members", value: "100+" },
          ].map((stat, i) => (
            <div 
              key={stat.label}
              className="text-center p-6 rounded-xl bg-card/30 border border-border/30"
            >
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
