/**
 * LongLe Dev V3 — Single Source of Truth for Products
 * Add or update products ONLY in this `products` array.
 * Overview, Statistics, Featured Projects, Currently Building,
 * Sidebar, My Projects, Category Filters, and Search all sync automatically.
 *
 * Product Schema:
 * - id:            Unique identifier string
 * - name:          Product display name
 * - description:   English description
 * - descriptionVi: Vietnamese description
 * - category:      Category name (used automatically for Category Filters)
 * - status:        "available" | "development"
 * - url:           Public URL (empty "" or null = Coming Soon, no broken link)
 * - icon:          Icon key ("swords" | "chess" | "message" | "grid" | "code" | "cpu" | "gamepad" | "sparkles")
 * - image:         Optional thumbnail image path/URL ("" when using icon)
 * - technologies:  Array of technology/topic tags
 * - featured:      true to show in Overview -> Featured Projects
 * - showInSidebar: true to show in Sidebar -> PROJECTS
 */
const products = [
  {
    id: "chesstool",
    name: "ChessTool",
    description: "A chess analysis and move suggestion tool powered by Stockfish.",
    descriptionVi: "Công cụ phân tích cờ vua và gợi ý nước đi ứng dụng engine Stockfish.",
    category: "Tool",
    status: "development",
    url: "",
    icon: "chess",
    image: "",
    technologies: ["Stockfish", "Chess Analysis"],
    featured: true,
    showInSidebar: true
  },
  {
    id: "messaging-app",
    name: "Messaging App",
    description: "A personal messaging application project.",
    descriptionVi: "Dự án ứng dụng nhắn tin cá nhân đang được thiết kế và xây dựng.",
    category: "Application",
    status: "development",
    url: "",
    icon: "message",
    image: "",
    technologies: ["Messaging", "Personal App"],
    featured: true,
    showInSidebar: true
  },
  {
    id: "stickman-mma",
    name: "Stickman MMA",
    description: "A browser-based stickman MMA fighting game.",
    descriptionVi: "Trò chơi đối kháng MMA phong cách người que chạy trực tiếp trên trình duyệt.",
    category: "Game",
    status: "available",
    url: "https://kencodeaa.github.io/mma-stickman/",
    icon: "swords",
    image: "",
    technologies: ["Browser Game", "MMA", "Web"],
    featured: true,
    showInSidebar: true
  },
  {
    id: "pixelmind",
    name: "PIXELMIND",
    description: "A visual learning platform focused on programming and mathematics.",
    descriptionVi: "Nền tảng học tập trực quan tập trung vào lập trình và toán học.",
    category: "Education",
    status: "development",
    url: "",
    icon: "grid",
    image: "",
    technologies: ["Visual Learning", "Programming", "Mathematics"],
    featured: true,
    showInSidebar: true
  },
  {
    id: "cube-time",
    name: "Cube Time",
    description: "A timer for cuber",
    descriptionVi: "Bấm giờ cho cuber",
    category: "Timer",
    status: "available",
    url: "https://cube-time-rust.vercel.app/",
    icon: "cube",
    image: "",
    technologies: ["cube", "rubic", "Web"],
    featured: true,
    showInSidebar: true
  }
];

window.products = products;
