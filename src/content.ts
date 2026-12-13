export type LinkRef = { label: string; url: string };

export type Project = {
  category: "Web" | "Data & AI" | "Systems";
  title: string;
  description: string;
  tech?: string;
  feature?: { image: string; link: string };
  links: LinkRef[];
};

export const projects: Project[] = [
  {
    title: "PinPlace",
    feature: { image: "pinplace", link: "Demo" },
    category: "Web",
    description:
      "A shared map where friends can add pins in real time and export their places to CSV or KML.",
    tech: "React, TypeScript, Vite, Tailwind CSS, Leaflet, Firebase, React Router",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/pinplace" },
      { label: "Demo", url: "https://pinplace.vercel.app/" },
    ],
  },
  {
    title: "Baseball Stats MCP Server",
    feature: { image: "baseball", link: "PyPI" },
    category: "Data & AI",
    description:
      "A set of 32 tools for comparing MLB players, exploring Statcast pitch data, and charting results.",
    tech: "Python, MCP, Async IO, Data Visualization",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/baseball-stats-mcp/" },
      { label: "PyPI", url: "https://pypi.org/project/baseball-stats-mcp/" },
    ],
  },
  {
    title: "BingeFlix",
    feature: { image: "bingeflix", link: "Live Demo" },
    category: "Web",
    description:
      "A streaming guide that finds where to watch a title and recommends films and shows based on your watchlist.",
    links: [
      { label: "Backend GitHub", url: "https://github.com/aringadre76/bingeflix-backend" },
      { label: "Frontend GitHub", url: "https://github.com/aringadre76/bingeflix-frontend" },
      { label: "Live Demo", url: "https://bingeflixstreaming.vercel.app/" },
      { label: "Video Demo", url: "https://www.youtube.com/watch?v=WiLgSWHEQ1E" },
    ],
  },
  {
    title: "Dino Game on Basys3",
    category: "Systems",
    description:
      "A dinosaur game for the Basys3 FPGA, with display drivers, hardware simulations, and tools for turning images into game assets.",
    tech: "SystemVerilog, FPGA (Basys3), Verilator, Vivado",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/dino-game" },
      { label: "Demo Video", url: "https://www.youtube.com/watch?v=A_kBcON_fjk" },
    ],
  },
  {
    title: "Real-Time Drawing Board",
    category: "Web",
    description:
      "A shared canvas that synchronizes strokes over WebSockets and smooths the lines between drawing points.",
    tech: "Django, Channels, Redis, WebSockets, Svelte",
    links: [
      { label: "Frontend GitHub", url: "https://github.com/aringadre76/real-time-drawing-board-frontend" },
      { label: "Backend GitHub", url: "https://github.com/aringadre76/real-time-drawing-board-backend-deploy" },
      { label: "Live Demo", url: "https://real-time-drawing-board-front-deploy.vercel.app/" },
    ],
  },
  {
    title: "Scholarly Research MCP Server",
    category: "Data & AI",
    description:
      "An AI assistant integration for searching PubMed, arXiv, and Google Scholar, analyzing papers, and managing citations.",
    tech: "TypeScript, MCP, Web Scraping, OpenAI",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/mcp-for-research" },
      { label: "NPM", url: "https://www.npmjs.com/package/scholarly-research-mcp" },
    ],
  },
  {
    title: "Amazon Link Cleaner",
    category: "Web",
    description:
      "A Python service that extracts the product and region from an Amazon URL, then returns a clean link without tracking parameters.",
    tech: "Python, URL parsing, HTTP API, Docker",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/amazon-link-cleaner" },
    ],
  },
  {
    title: "HabitTracker",
    category: "Web",
    description:
      "A calendar for recording daily habits and reviewing progress over time.",
    tech: "React, Vite",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/habit-tracker/" },
      { label: "Demo", url: "https://habit-tracker.vercel.app/" },
    ],
  },
  {
    title: "Satisfactory Game Data API",
    category: "Web",
    description:
      "A searchable API that turns Satisfactory game files into item data, recipes, and production calculations for factory planners.",
    tech: "Python, FastAPI, Uvicorn, REST API, JSON",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/satisfactory-api" },
    ],
  },
  {
    title: "Austere Browser",
    category: "Systems",
    description:
      "A custom Chromium build with adjustable tab suspension, lower memory limits, and fewer background services.",
    tech: "C++, Chromium, GN Build, Python, Bash, Linux",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/austere-browser" },
    ],
  },
  {
    title: "BananaSlug Emulator",
    category: "Systems",
    description:
      "A C++ emulator for a custom processor architecture, with a virtual CPU, memory, ROM loading, and a graphical display.",
    tech: "C++17, SDL2, CMake, Emulator, Testing",
    links: [{ label: "GitHub", url: "https://github.com/aringadre76/cpp-emulator" }],
  },
  {
    title: "Distributed Task Queue System",
    category: "Systems",
    description:
      "A design for a distributed queue that assigns jobs to workers, retries failed tasks, and tracks system health.",
    tech: "Go, Redis, RabbitMQ, PostgreSQL, Kubernetes",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/distributed-task-queue" },
    ],
  },
  {
    title: "Easy Wireshark",
    category: "Data & AI",
    description:
      "A web interface that uses a local language model to interpret questions about network traffic and explain protocols.",
    tech: "Python, tshark, LLM, Network Analysis",
    links: [{ label: "GitHub", url: "https://github.com/aringadre76/easy-wireshark" }],
  },
  {
    title: "Image Classification Project",
    category: "Data & AI",
    description:
      "A PyTorch pipeline for training a ResNet-50 image classifier and exporting predictions for unlabeled images.",
    tech: "Python, PyTorch, ResNet-50, Data Processing",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/ImageClassifcationModel" },
    ],
  },
  {
    title: "Intermediate Representation Compiler",
    category: "Systems",
    description:
      "A compiler that parses source code, produces an intermediate representation, and removes redundant calculations.",
    tech: "Python, Compiler Design, IR, Optimization",
    links: [{ label: "GitHub", url: "https://github.com/aringadre76/ir-compiler" }],
  },
  {
    title: "OpenBiomechanics Injury Risk Assessment",
    category: "Data & AI",
    description:
      "A machine learning pipeline that extracts more than 195 features from pitching motion data to study injury risk.",
    tech: "Python, ML, Time-series Feature Engineering",
    links: [
      { label: "GitHub", url: "https://github.com/aringadre76/baseball-injury-risk-assessment/" },
    ],
  },
];

export type Experience = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    title: "Co-op Intern – GenAI CPU Analytics Tool",
    company: "Nutanix",
    period: "Jan 2025 – June 2025",
    bullets: [
      "Architected containerized benchmarking platform for CPU inference of LLMs using Docker Compose, achieving 95% deployment consistency across client and VM services",
      "Built interactive Streamlit UI supporting 10+ LLM models with configurable parameters, reducing manual testing effort by 80%",
      "Configured Prometheus metrics pipeline collecting 50+ system metrics and designed Grafana dashboards for real-time performance analysis",
      "Designed SQLite schema with 6 normalized tables storing 10,000+ benchmark records for trend analysis",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "The Difference LLC",
    period: "Sept 2023 – June 2025",
    bullets: [
      "Architected Flutter mobile components with Provider state management, streamlining 15+ interactive features and improving responsiveness by 30%",
      "Integrated 8 third-party APIs (payments, social), boosting user engagement by 45% and enabling 5 new features",
      "Authored API documentation for 25+ endpoints using Swagger, cutting onboarding time by 50%",
      "Implemented GitHub Actions CI/CD with a 3-stage deployment, reducing deployment time from 45 to 12 minutes and achieving 99% success rate",
    ],
  },
  {
    title: "Engineer – Product Demos & Website Revamp",
    company: "Othentk",
    period: "2025 – Present",
    bullets: [
      "Presented product at 5+ startup events and trade shows, collecting feedback from 200+ potential customers and 12 investors, generating 3 qualified leads",
      "Redesigned company website for responsive performance, achieving 40% faster page loads and 25% higher user engagement",
    ],
  },
];

export const contactLinks = [
  {
    icon: "email",
    title: "Email",
    value: "aringadre@gmail.com",
    href: "mailto:aringadre@gmail.com",
  },
  {
    icon: "github",
    title: "GitHub",
    value: "github.com/aringadre76",
    href: "https://github.com/aringadre76",
  },
  {
    icon: "linkedin",
    title: "LinkedIn",
    value: "linkedin.com/in/arin-gadre",
    href: "https://www.linkedin.com/in/arin-gadre",
  },
] as const;
