import type {
  SocialLink,
  Project,
  Experience,
} from "@/types";

const TECH_STACK = {
  LARAVEL: "Laravel",
  FILAMENT: "Filament",
  MYSQL: "MySQL",
  REACT: "React.js",
  NEXT: "Next.js",
  TS: "TypeScript",
  JS: "JavaScript",
  TAILWIND: "Tailwind CSS",
  SHADCN: "Shadcn UI",
  FIREBASE: "Firebase",
  QUERY: "Tanstack Query",
  REDUX: "Redux",
  CYPRESS: "Cypress",
  LEAFLET: "Leaflet",
  SVELTE: "SvelteKit",
  DAISY: "DaisyUI",
  RTK: "RTK Query",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Github",
    name: "nelanjoe",
    href: "https://github.com/nelanjoe",
    icon: "simple-icons:github",
  },
  {
    label: "LinkedIn",
    name: "nelan17",
    href: "https://www.linkedin.com/in/nelan17/",
    icon: "simple-icons:linkedin",
  },
  {
    label: "Instagram",
    name: "nelan_17",
    href: "https://www.instagram.com/nelan_17",
    icon: "simple-icons:instagram",
  },
  {
    label: "Email",
    name: "nelanjorelat@gmail.com",
    href: "mailto:nelanjorelat@gmail.com",
    icon: "simple-icons:maildotru",
  },
];

// 2. Data Projects
export const PROJECTS: Project[] = [
  {
    id: "performa",
    title: "Perfomaku",
    description: "Admin Page for Performa",
    cover: "/images/performa.webp",
    href: "https://www.performaku.com/",
    date: "2026",
    className: "md:col-span-3",
    tags: [TECH_STACK.LARAVEL, TECH_STACK.FILAMENT, TECH_STACK.MYSQL],
  },
  {
    id: "digimax",
    title: "Digimax",
    description: "Admin Page for Digimax",
    cover: "/images/digimax.webp",
    href: "https://digimaxnirankara.com/",
    date: "2025",
    className: "md:col-span-1",
    tags: [TECH_STACK.LARAVEL, TECH_STACK.FILAMENT, TECH_STACK.MYSQL],
  },
  {
    id: "wealth_wise",
    title: "Wealth Wise",
    description: "Financial Tracker App",
    cover: "/images/wealth-wise.png",
    href: "https://wealth-wise-eight.vercel.app/",
    date: "2024",
    className: "md:col-span-2",
    tags: [
      TECH_STACK.REACT,
      TECH_STACK.TS,
      TECH_STACK.QUERY,
      TECH_STACK.FIREBASE,
      TECH_STACK.TAILWIND,
      TECH_STACK.SHADCN,
    ],
  },
  {
    id: "sig_frontend",
    title: "SIG Frontend",
    description: "System Information Geographic",
    cover: "/images/sig-app.webp",
    href: "https://github.com/SIG-STT-NF/frontend",
    date: "2024",
    className: "md:col-span-2",
    tags: [
      TECH_STACK.REACT,
      TECH_STACK.JS,
      TECH_STACK.QUERY,
      TECH_STACK.LEAFLET,
      TECH_STACK.TAILWIND,
      TECH_STACK.SHADCN,
    ],
  },
  {
    id: "forum_app",
    title: "Forum App",
    description: "Forum Discussion For Community Learning",
    cover: "/images/forum-app.webp",
    href: "https://forum-app-blond.vercel.app/",
    date: "2024",
    className: "md:col-span-1",
    tags: [
      TECH_STACK.REACT,
      TECH_STACK.JS,
      TECH_STACK.REDUX,
      TECH_STACK.CYPRESS,
      TECH_STACK.TAILWIND,
    ],
  },
  {
    id: "mooc_last_king",
    title: "MOOC Last King Academy",
    description: "Massive Open Online Course for helping other",
    cover: "/images/mooc-last-king.webp",
    href: "https://github.com/NelanJoe/final-project-fe-binar",
    date: "2023",
    className: "md:col-span-2",
    tags: [
      TECH_STACK.REACT,
      TECH_STACK.JS,
      TECH_STACK.REDUX,
      TECH_STACK.RTK,
      TECH_STACK.TAILWIND,
    ],
  },
  {
    id: "movieflix",
    title: "Movieflix",
    description: "Movies app",
    cover: "/images/movies-app.png",
    href: "https://sveltekit-movies-app.vercel.app/",
    date: "2023",
    className: "md:col-span-3",
    tags: [TECH_STACK.SVELTE, TECH_STACK.DAISY],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "it_developer",
    company: "PT Latis Tenologi Indonesia",
  },
  {
    id: "web_developer",
    company: "PT Digimax Daksa Nirankara",
  },
  {
    id: "operational_staff",
    company: "PT Nurul Fikri Cipta Inovasi",
  },
  {
    id: "asdos_bp",
    company: "Sekolah Tinggi Teknologi Terpadu Nurul Fikri",
  },
  {
    id: "asdos_db",
    company: "Sekolah Tinggi Teknologi Terpadu Nurul Fikri",
  },
];
