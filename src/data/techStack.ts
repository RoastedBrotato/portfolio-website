import { TechCategory } from "@/types";

export const techStack: TechCategory[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Python", "FastAPI", "Go", "Rust", "PHP / Laravel", "C# / .NET Core", "REST APIs", "GraphQL"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "SQL Server", "MongoDB", "Supabase"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    category: "Infrastructure",
    items: ["Docker", "Azure", "GitHub Actions / CI-CD", "Message Queues", "WebSockets"],
  },
  {
    category: "AI",
    items: ["LLMs", "RAG Pipelines", "Whisper", "XTTS", "Speaker Diarization", "Hugging Face"],
  },
];
