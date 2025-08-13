import { GitHubProject } from "./types";

const GITHUB_API_URL = "https://api.github.com/graphql";

const GET_PINNED_PROJECTS_QUERY = `
  query {
    user(login: "JainCK") {
      pinnedItems(first: 6, types: REPOSITORY) {
        edges {
          node {
            ... on Repository {
              id
              name
              description
              url
              repositoryTopics(first: 10) {
                edges {
                  node {
                    topic {
                      name
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export async function fetchGitHubProjects(): Promise<GitHubProject[]> {
  // Check if GitHub token is available
  if (
    !process.env.GITHUB_ACCESS_TOKEN ||
    process.env.GITHUB_ACCESS_TOKEN === "ghp_your_actual_token_here" ||
    process.env.GITHUB_ACCESS_TOKEN === "github_access_token" ||
    process.env.GITHUB_ACCESS_TOKEN === "your_github_token_here"
  ) {
    console.warn("GitHub token not configured, using mock data");
    return getMockProjects();
  }

  try {
    const response = await fetch(GITHUB_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: GET_PINNED_PROJECTS_QUERY,
      }),
      // Cache for 1 hour
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error(`GitHub API error: ${response.status}`);
      return getMockProjects();
    }

    const { data, errors } = await response.json();

    if (errors) {
      console.error("GraphQL errors:", errors);
      return getMockProjects();
    }

    const pinnedProjects: GitHubProject[] = data.user.pinnedItems.edges.map(
      ({ node }: any) => ({
        id: node.id,
        name: node.name,
        description: node.description,
        url: node.url,
        topics: node.repositoryTopics.edges.map(
          ({ node }: any) => node.topic.name
        ),
      })
    );

    return pinnedProjects;
  } catch (error) {
    console.error("Error fetching GitHub projects:", error);
    return getMockProjects();
  }
}

// Mock data fallback
function getMockProjects(): GitHubProject[] {
  return [
    {
      id: "1",
      name: "Portfolio Website",
      description:
        "A modern portfolio website built with Next.js, TypeScript, and Tailwind CSS",
      url: "https://github.com/JainCK/portfolio-v3",
      topics: ["nextjs", "typescript", "tailwindcss", "portfolio", "react"],
    },
    {
      id: "2",
      name: "E-Commerce API",
      description:
        "A robust backend API for e-commerce applications with authentication and payment processing",
      url: "https://github.com/JainCK/ecommerce-api",
      topics: ["nodejs", "express", "mongodb", "api", "backend"],
    },
    {
      id: "3",
      name: "Task Management App",
      description:
        "Full-stack task management application with real-time updates and collaboration features",
      url: "https://github.com/JainCK/task-manager",
      topics: ["react", "nodejs", "websockets", "postgresql", "fullstack"],
    },
    {
      id: "4",
      name: "AI Content Generator",
      description:
        "AI-powered content generation tool using OpenAI API with custom prompt engineering",
      url: "https://github.com/JainCK/ai-content-generator",
      topics: ["ai", "openai", "python", "flask", "nlp"],
    },
    {
      id: "5",
      name: "Real-time Chat App",
      description:
        "Real-time messaging application with rooms, file sharing, and online presence",
      url: "https://github.com/JainCK/realtime-chat",
      topics: ["socketio", "react", "nodejs", "redis", "realtime"],
    },
    {
      id: "6",
      name: "Data Analytics Dashboard",
      description:
        "Interactive dashboard for data visualization and analytics with various chart types",
      url: "https://github.com/JainCK/analytics-dashboard",
      topics: [
        "react",
        "chartjs",
        "data-visualization",
        "dashboard",
        "analytics",
      ],
    },
  ];
}
