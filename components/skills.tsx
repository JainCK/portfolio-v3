"use client"

import type React from "react"
import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { TECHNOLOGIES } from "@/lib/skill"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const headerRef = useRef<HTMLHeadingElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  return (
    <section id="skills" className="relative py-24 overflow-hidden bg-black" ref={containerRef}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent"
          style={{ y: backgroundY }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          ref={headerRef}
          className="text-4xl font-bold text-center mb-8 text-white tracking-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          Tools & Technologies
        </motion.h2>

        <motion.p
          className="text-md text-center max-w-2xl mx-auto mb-10 text-white/70 font-light"
          initial={{ opacity: 0 }}
          animate={isHeaderInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          Technologies and frameworks I use to build robust, scalable systems and intelligent automation solutions.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {TECHNOLOGIES.map((tech, categoryIndex) => (
            <TechCategoryCard key={tech.category} tech={tech} index={categoryIndex} />
          ))}
        </div>
      </div>
    </section>
  )
}

const TechCategoryCard = ({
  tech,
  index,
}: {
  tech: (typeof TECHNOLOGIES)[0]
  index: number
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const isCardInView = useInView(cardRef, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isCardInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.1 * index,
        ease: [0.21, 1.02, 0.73, 1],
      }}
    >
      <Card className="h-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-white">{tech.category}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {tech.items.map((item, itemIndex) => (
              <TechItem key={item.name} item={item} index={itemIndex} isVisible={isCardInView} />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

const TechItem = ({
  item,
  index,
  isVisible,
}: {
  item: { name: string; icon: React.ComponentType }
  index: number
  isVisible: boolean
}) => {
  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.4,
        delay: 0.3 + 0.05 * index,
        ease: "easeOut",
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <div className="relative p-3 border border-white/20 hover:border-white/40 hover:bg-white/10 hover:scale-110 transition-all duration-300">
          <span className="text-2xl text-white">{item.icon && <item.icon />}</span>

          {/* Tooltip */}
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none z-10">
            <Badge variant="secondary" className="whitespace-nowrap shadow-lg bg-white text-black">
              {item.name}
            </Badge>
          </span>
        </div>
      </div>
    </motion.div>
  )
}
