export const profile = {
  name: "Víctor A. Carrillo B.",
  tagline: "Full Stack Engineer & AI Automation Specialist",
  title:
    "Full Stack Engineer & AI Automation Specialist | Desarrollador dinámico con sólida experiencia en optimización de procesos empresariales y despliegue de soluciones tecnológicas.",
  summary:
    "Desarrollador dinámico con sólida experiencia en la optimización de procesos empresariales y despliegue de soluciones tecnológicas. Especialista en el desarrollo Frontend con React.js y Backend con PHP, con alta capacidad para integrar herramientas de IA (Cursor, GPT) en el flujo de trabajo para acelerar el desarrollo. Experto en implementación de sistemas administrativos, automatización de CRMs y despliegue en entornos AWS. Enfocado en la limpieza de código, escalabilidad y mejora de la experiencia de usuario.",
  stats: [
    { label: "Seguidores", value: "500+", icon: "Users" },
    { label: "Contactos", value: "200+", icon: "UserPlus" },
    { label: "Visitas", value: "1.2k", icon: "Eye" },
  ],
};

export const contact = {
  phone: "+58 412.457.8781",
  email: "victorcarrillox2@gmail.com",
  github: "https://github.com/victorx2",
  linkedin: "https://www.linkedin.com/in/víctor-carrillo-2742b3176/",
};

export const about = profile.summary;

export const experiences = [
  {
    company: "Rodaindustria C.A.",
    location: "Maracay",
    role: "Desarrollador Web & Especialista en Automatización",
    period: "Oct 2025 – Ene 2026",
    points: [
      "Diseñé y desplegué una Landing Page corporativa en 3 días con Cursor AI, optimizando el tiempo de entrega en un 70%.",
      "Despliegue en Vercel, gestión de dominios en GoDaddy e implementación de Google Search Console para SEO.",
      "Migración de datos hacia Alegra ERP e implementación de flujos de automatización en Kommo CRM.",
      "Bots conversacionales integrando Gemini Pro 1.5 (diagramas de flujo y nodos lógicos) para WhatsApp e Instagram.",
      "Integración Zadarma con Kommo para Call Center desde el CRM.",
    ],
    icon: "Building2",
  },
  {
    company: "Proyecto Freelance",
    location: "Orlando, Florida",
    role: "Desarrollador Full Stack",
    period: "Abr 2025 – Oct 2025",
    points: [
      "Sistema administrativo desde cero con arquitectura MVC (PHP y JavaScript).",
      "Despliegue en AWS garantizando disponibilidad y escalabilidad.",
      "Validaciones críticas en Frontend y Backend y refactorización para mejorar rendimiento.",
    ],
    icon: "Briefcase",
  },
  {
    company: "latradebot",
    location: "Colombia",
    role: "Desarrollador Full Stack",
    period: "Feb 2025 – Abr 2025",
    points: [
      "Personalicé y optimicé plantillas complejas de React.js (Ynex), reduciendo dependencias y peso de carga.",
      "Implementé i18next para soporte multi-idioma (FR, BR, PT, ES, EN).",
      "Integración de dashboards financieros con APIs de trading para visualización en tiempo real de criptomonedas.",
    ],
    icon: "TrendingUp",
  },
];

export const education = [
  {
    institution: "U.E.P. San Cayetano / U.E.P. Francisco Miranda",
    degree: "Bachillerato",
    period: "",
  },
  {
    institution: "Universidad Federico Brito Figueroa",
    degree: "T.S.U. en Informática",
    period: "2020 – 2025",
  },
  {
    institution: "Universidad Federico Brito Figueroa",
    degree: "Ingeniería en Sistemas",
    period: "2020 – Presente",
  },
];

export const skillCategories = [
  {
    name: "Lenguajes",
    skills: ["JavaScript (ES6+)", "PHP", "C", "HTML5", "CSS3/SASS"],
  },
  {
    name: "Frameworks / Librerías",
    skills: ["React.js", "Bootstrap", "Tailwind CSS", "Composer"],
  },
  {
    name: "IA y Productividad",
    skills: ["Cursor (AI Code Editor)", "ChatGPT", "Gemini Pro", "Albato"],
  },
  {
    name: "Backend & DB",
    skills: ["MySQL", "Arquitectura MVC", "API REST (CRUD)", "Integración de APIs"],
  },
  {
    name: "Infraestructura",
    skills: ["AWS (EC2/S3)", "Git/GitHub", "Vercel", "GoDaddy"],
  },
  {
    name: "Sistemas Empresariales",
    skills: ["Profit Plus", "Odoo", "Alegra", "Kommo CRM", "WooCommerce"],
  },
];

export const projects = [
  {
    name: "Rodaindustria Landing",
    description: "Landing corporativa con Cursor AI, Vercel, Alegra ERP y Kommo CRM.",
  },
  {
    name: "latradebot Dashboard",
    description: "Dashboards financieros con React.js, i18next y APIs de trading.",
  },
  {
    name: "Sistema Freelance Orlando",
    description: "Sistema administrativo MVC (PHP/JS) desplegado en AWS.",
  },
];

export const services = [
  {
    title: "Full Stack Development",
    description: "React, Next.js, PHP y arquitecturas escalables.",
    icon: "Code2",
  },
  {
    title: "Implementación ERP/CRM",
    description: "Kommo CRM, Alegra, Odoo y automatización de flujos.",
    icon: "Database",
  },
  {
    title: "AI Agent Integration",
    description: "Cursor, LLMs y chatbots con Gemini Pro.",
    icon: "Bot",
  },
  {
    title: "Cloud Infrastructure",
    description: "AWS (EC2/S3), Vercel y despliegue seguro.",
    icon: "Cloud",
  },
];
