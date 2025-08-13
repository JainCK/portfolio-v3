"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SocialLinks, ContactInfo } from "@/lib/config";

interface HeroProps {
  socialLinks: SocialLinks;
  contactInfo: ContactInfo;
}

export default function Hero({ socialLinks, contactInfo }: HeroProps) {
  // Pre-defined positions and animations to avoid hydration mismatch
  const floatingElements = [
    { left: "30.5%", top: "29.3%", text: "{ }", duration: 25 },
    { left: "60.3%", top: "41.7%", text: "< />", duration: 20 },
    { left: "46.1%", top: "29.6%", text: "API", duration: 18 },
    { left: "5.2%", top: "86.3%", text: "DB", duration: 22 },
    { left: "56.7%", top: "7.3%", text: "[]", duration: 24 },
    { left: "66.3%", top: "71.8%", text: "()", duration: 16 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-8, 8, -8],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {floatingElements.map((element, i) => (
          <motion.div
            key={i}
            className="absolute text-gray-300 font-mono text-xs select-none"
            style={{
              left: element.left,
              top: element.top,
            }}
            animate={{
              x: [0, 5, 0, -5, 0],
              y: [0, -3, 0, 3, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              repeatType: "reverse" as const,
              ease: "linear" as const,
            }}
          >
            {element.text}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-block px-6 py-2 bg-white/80 backdrop-blur-sm text-gray-700 rounded-full text-sm font-medium tracking-wide border border-gray-200 shadow-sm">
              Co-Founder & CTO at Arcnetic
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
          >
            <span className="text-gray-700 mr-5">Hi I'm</span>
            <span className="text-gray-900">Jain</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Crafting scalable backend systems and AI automation solutions that
            power modern businesses. Specializing in full-stack development with
            a focus on robust architecture.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Button
              size="lg"
              className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 rounded-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 shadow-lg"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 rounded-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get In Touch
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-8"
          >
            <motion.a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-gray-300 transition-all duration-300 rounded-sm shadow-sm"
            >
              <Github className="w-6 h-6 text-gray-700" />
            </motion.a>
            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-gray-300 transition-all duration-300 rounded-sm shadow-sm"
            >
              <Linkedin className="w-6 h-6 text-gray-700" />
            </motion.a>
            <motion.a
              href={`mailto:${contactInfo.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-gray-300 transition-all duration-300 rounded-sm shadow-sm"
            >
              <Mail className="w-6 h-6 text-gray-700" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ArrowDown className="w-6 h-6 text-gray-400" />
      </motion.div>
    </section>
  );
}
