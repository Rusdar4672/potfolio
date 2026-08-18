export interface Project {
  title: string;
  category: string;
  description: string;
  metrics?: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Artem",
  role: "Fullstack / Backend Developer",
  status: "Open for offers & high-impact projects",
  bio: "Разрабатываю производительные бэкенд-сервисы, распределенные системы и отзывчивые интерфейсы. Фокус на надежности архитектуры и оптимизации.",
  telegram: "https://t.me/Syruxcc",
  telegramHandle: "@Syruxcc",
  github: "https://github.com/Rusdar4672",
  email: "kin3141592@gmail.com", // укажи актуальную почту
};
export const TECH_STACK = [
  { name: "Go (Golang)", category: "Core Backend & Concurrency", badge: "Primary", level: "High-load" },
  { name: "Python", category: "APIs, Async, Scripting & AI", badge: "Primary", level: "Fast Prototyping" },
  { name: "C# / .NET", category: "Desktop & Internal Services", badge: "Core", level: "Robust Systems" },
  { name: "TypeScript / React", category: "Modern SPAs & Web Apps", badge: "Frontend", level: "Clean Architecture" },
  { name: "PostgreSQL / SQLite", category: "Databases & Optimization", badge: "Data", level: "Indexing & Queries" },
  { name: "Docker & Linux", category: "Containers & CI/CD", badge: "DevOps", level: "Deployment" },
];

export const PROJECTS: Project[] = [
  {
    title: "High-Performance Analytics Pipeline",
    category: "Backend / Distributed Systems",
    description: "Сервис агрегации и потоковой обработки событий в реальном времени. Спроектирован на пуле горутин с пакетной записью в базу.",
    metrics: "Задержка <15ms при 5k+ rps",
    tags: ["Go", "PostgreSQL", "Docker", "REST"],
    githubUrl: "https://github.com",
    liveUrl: "https://demo.example.com",
    featured: true,
  },
  {
    title: "Desktop Automation & Management Suite",
    category: "Fullstack / Desktop Client",
    description: "Кроссплатформенное приложение для локального учета данных и автоматизированного формирования отчетов.",
    metrics: "Холодный старт < 0.4s",
    tags: ["Go", "Wails", "React", "TypeScript", "SQLite"],
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    title: "AI-Powered Workflow Automation",
    category: "AI Integration / Async Service",
    description: "Асинхронный микросервис анализа задач и документов с интеграцией LLM API и фоновой очередью.",
    metrics: "Экономия до 80% рутины",
    tags: ["Python", "FastAPI", "AsyncIO", "LLM APIs"],
    githubUrl: "https://github.com",
  },
];