"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GitHubProject } from "@/lib/types";

interface ProjectCardProps {
  project: GitHubProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div variants={itemVariants} whileHover={{ y: -5 }}>
      <Card className="h-full bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300 group">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-black group-hover:text-gray-700 transition-colors duration-200">
            {project.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col justify-between h-full">
          <div>
            <p className="text-gray-600 mb-4 line-clamp-3">
              {project.description || "No description available"}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.topics.slice(0, 5).map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              onClick={() => window.open(project.url, "_blank")}
            >
              <Github className="w-4 h-4 mr-2" />
              View Code
            </Button>
            <Button
              size="sm"
              className="bg-black hover:bg-gray-800 text-white"
              onClick={() => window.open(project.url, "_blank")}
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
