"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  GraduationCap,
  User,
  Building2,
  ChevronRight,
} from "lucide-react";

export default function About() {
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState("intro");
  const [selectedExperience, setSelectedExperience] = useState<keyof typeof experiences>("arcnetic");

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const experiences = {
    arcnetic: {
      title: "Co-Founder & CTO at Arcnetic",
      period: "2024 - Present",
      type: "Current" as const,
      description:
        "Leading the technical vision and development at Arcnetic, a cutting-edge software development company specializing in AI automation and backend development for businesses.",
      achievements: [
        "Built AI automation platform serving 50+ enterprise clients",
        "Architected microservices handling millions of API requests daily",
        "Reduced manual business processes by 80% through intelligent automation",
        "Maintained 99.9% uptime across cloud infrastructure",
      ],
    },
    freelance: {
      title: "Freelance Full-Stack Developer",
      period: "2023 - 2025",
      type: "Current" as const,
      description:
        "Independent developer partnering with startups and established businesses to bring their digital visions to life, from concept to deployment.",
      achievements: [
        "Delivered 25+ successful projects across various industries",
        "Built scalable web applications using modern tech stacks",
        "Implemented DevOps practices reducing deployment time by 60%",
        "Maintained long-term client relationships with 95% satisfaction rate",
      ],
    },
    tcs: {
      title: "Developer at TCS",
      period: "2022 - 2023",
      type: "Previous" as const,
      description:
        "Part of a dynamic team developing and maintaining enterprise-level applications for global clients at Tata Consultancy Services.",
      achievements: [
        "Contributed to large-scale applications serving millions of users",
        "Implemented agile methodologies improving team productivity by 40%",
        "Mentored junior developers in best practices and code quality",
        "Received recognition for outstanding performance and innovation",
      ],
    },
  };

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <main className="container max-w-6xl mx-auto px-4 py-12 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12 text-gray-900 tracking-tight"
        >
          About Me
        </motion.h2>

        {/* Introduction Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden border border-gray-200 shadow-sm bg-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <User className="h-6 w-6 text-gray-600" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Introduction
                  </h3>
                </div>

                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    As Co-Founder & CTO of Arcnetic, I lead the technical vision
                    for a company that's transforming how businesses operate
                    through AI automation and robust backend systems. My
                    expertise spans the entire technology stack, from crafting
                    intuitive user interfaces to architecting enterprise-grade
                    server solutions that handle millions of requests daily.
                  </p>

                  <p>
                    With over 5 years of experience in software development,
                    I've had the privilege of working with diverse clients -
                    from innovative startups to Fortune 500 companies. My
                    approach combines cutting-edge technology with
                    business-focused thinking, ensuring that every solution not
                    only meets technical requirements but drives real business
                    value.
                  </p>

                  <p>
                    At Arcnetic, we specialize in AI automation solutions that
                    reduce manual processes by up to 80%, allowing businesses to
                    focus on what matters most - growth and innovation. My
                    technical leadership has helped us maintain 99.9% uptime
                    across our cloud infrastructure while serving over
                    enterprise clients across the globe.
                  </p>

                  <p>
                    Beyond my role at Arcnetic, I continue to work as a
                    freelance developer, partnering with businesses to bring
                    their digital visions to life. This dual perspective - both
                    as a technology leader and hands-on developer - keeps me
                    grounded in the practical challenges of modern software
                    development while pushing the boundaries of what's possible
                    with AI and automation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="h-6 w-6 text-gray-600" />
              <h3 className="text-2xl font-bold text-gray-900">Experience</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Experience List */}
              <div className="space-y-3">
                {Object.entries(experiences).map(([key, exp]) => (
                  <motion.button
                    key={key}
                    onClick={() => setSelectedExperience(key as keyof typeof experiences)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                      selectedExperience === key
                        ? "border-gray-900 bg-gray-50 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <Badge
                          className={`mb-2 ${
                            exp.type === "Current"
                              ? "bg-gray-900"
                              : "bg-gray-600"
                          }`}
                        >
                          {exp.period}
                        </Badge>
                        <h4 className="font-semibold text-gray-900 text-sm">
                          {exp.title}
                        </h4>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 transition-transform ${
                          selectedExperience === key ? "rotate-90" : ""
                        }`}
                      />
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Experience Details */}
              <div className="lg:col-span-2">
                <Card className="border border-gray-200 shadow-sm bg-white">
                  <CardContent className="p-6">
                    <motion.div
                      key={selectedExperience}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`p-3 rounded-full ${
                            experiences[selectedExperience].type === "Current"
                              ? "bg-gray-900"
                              : "bg-gray-100"
                          }`}
                        >
                          {selectedExperience === "arcnetic" ? (
                            <Building2
                              className={`h-6 w-6 ${
                                experiences[selectedExperience].type ===
                                "Current"
                                  ? "text-white"
                                  : "text-gray-600"
                              }`}
                            />
                          ) : (
                            <Briefcase
                              className={`h-6 w-6 ${
                                experiences[selectedExperience].type ===
                                "Current"
                                  ? "text-white"
                                  : "text-gray-600"
                              }`}
                            />
                          )}
                        </div>
                        <div>
                          <Badge
                            className={`mb-2 ${
                              experiences[selectedExperience].type === "Current"
                                ? "bg-gray-900"
                                : "bg-gray-600"
                            }`}
                          >
                            {experiences[selectedExperience].period}
                          </Badge>
                          <h4 className="text-xl font-bold text-gray-900">
                            {experiences[selectedExperience].title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {experiences[selectedExperience].description}
                      </p>

                      <div>
                        <h5 className="font-semibold text-gray-900 mb-3">
                          Key Achievements:
                        </h5>
                        <ul className="space-y-2">
                          {experiences[selectedExperience].achievements.map(
                            (achievement, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2"
                              >
                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-gray-600 text-sm">
                                  {achievement}
                                </span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="h-6 w-6 text-gray-600" />
              <h3 className="text-2xl font-bold text-gray-900">Education</h3>
            </div>

            <div className="space-y-6">
              <Card className="overflow-hidden border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-100 p-3 rounded-full">
                      <GraduationCap className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <Badge className="mb-2 bg-gray-900 hover:bg-gray-800">
                        2023 - 2025
                      </Badge>
                      <h4 className="text-xl font-bold text-gray-900">
                        Master's in Computer Application
                      </h4>
                      <p className="text-gray-600 mt-2 leading-relaxed">
                        Specialized in advanced software development
                        methodologies and enterprise application architecture.
                        My thesis explored the intersection of machine learning
                        and user experience design, proposing new frameworks for
                        adaptive interfaces.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border border-gray-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-100 p-3 rounded-full">
                      <GraduationCap className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <Badge className="mb-2 bg-gray-900 hover:bg-gray-800">
                        2018 - 2021
                      </Badge>
                      <h4 className="text-xl font-bold text-gray-900">
                        Bachelor's in Computer Application
                      </h4>
                      <p className="text-gray-600 mt-2 leading-relaxed">
                        Built a strong foundation in computer science
                        fundamentals, software engineering principles, and
                        full-stack development. Participated in numerous
                        hackathons and coding competitions, developing a passion
                        for collaborative problem-solving.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </section>
  );
}
