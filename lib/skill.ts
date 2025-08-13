import type { IconType } from "react-icons";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiDocker,
  DiGit,
  DiMysql,
  DiPostgresql,
  DiMongodb,
  DiRedis,
  DiPython,
} from "react-icons/di";
import {
  SiCplusplus,
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiTailwindcss,
  SiGithub,
  SiKubernetes,
  SiApachekafka,
  SiGo,
  SiNestjs,
  SiAmazonwebservices, // Fixed AWS icon import name
  SiGooglecloud,
  SiLangchain,
  SiN8N,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

export interface Technology {
  category: string;
  items: {
    name: string;
    icon: IconType;
  }[];
}

export const TECHNOLOGIES: Technology[] = [
  {
    category: "Languages",
    items: [
      { name: "C/C++", icon: SiCplusplus },
      { name: "Python", icon: DiPython },
      { name: "Golang", icon: SiGo },
      { name: "JavaScript", icon: DiJavascript1 },
      { name: "TypeScript", icon: SiTypescript },
      { name: "SQL", icon: DiMysql },
    ],
  },
  {
    category: "Web Development",
    items: [
      { name: "React", icon: DiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: DiNodejs },
      { name: "Express.js", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    category: "Databases & Infrastructure",
    items: [
      { name: "PostgreSQL", icon: DiPostgresql },
      { name: "MySQL", icon: DiMysql },
      { name: "MongoDB", icon: DiMongodb },
      { name: "Redis", icon: DiRedis },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Kafka", icon: SiApachekafka },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: SiAmazonwebservices }, // Updated to use correct AWS icon
      { name: "Azure", icon: VscAzure }, // Using correct Azure icon export
      { name: "GCP", icon: SiGooglecloud },
      { name: "Docker", icon: DiDocker },
      { name: "Git", icon: DiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "n8n", icon: SiN8N },
      { name: "LangChain", icon: SiLangchain },
    ],
  },
];
