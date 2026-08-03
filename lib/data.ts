export const profile = {
  name: "Víctor A. Carrillo B.",
  tagline: "Arquitecto de Sistemas y Automatización",
  title:
    "Ingeniero de software especializado en MES/ERP industrial, e-commerce y plataformas comerciales. Partner tecnológico de Dynasty Marketing y Ova Vision.",
  summary:
    "Arquitecto de Sistemas y Automatización (HOSAI · VIC-ARX). Metodología orientada a traducir procesos reales de planta y negocio en sistemas digitales, con rigurosidad técnica y despliegue en producción. Desarrollo acelerado asistido por IA (Cursor Pro, Claude). Partner tecnológico de Dynasty Marketing y Ova Vision; disponibilidad parcial para contratos largos remoto desde Venezuela.",
  location: "Venezuela · Remote",
  availability: "Parcial · Contratos largos",
  focus: "Automatización · ERP · IA",
  brand: "HOSAI · VIC-ARX",
  company: "Dynasty Marketing & AI",
  degree: "Ingeniero Informático",
  avatar: "/avatar.jpg",
  stats: [
    { label: "Seguidores", value: "500+", icon: "Users" },
    { label: "Contactos", value: "200+", icon: "UserPlus" },
    { label: "Visitas", value: "1.2k", icon: "Eye" },
  ],
};

export const contact = {
  phone: "+58 412.457.8781",
  email: "victorcarrillox2@gmail.com",
  whatsapp: "https://wa.me/584124578781",
  github: "https://github.com/victorx2",
  linkedin: "https://www.linkedin.com/in/victor-andres-carrillo-barreto",
  facebook: "https://facebook.com/VikProgramador",
  youtube: "https://youtube.com/@victorcarrillo8474",
  instagram: "https://instagram.com/vikprogramador",
  portfolio: "https://victor-portafolio-swart.vercel.app/",
  manifesto: "https://victorx2.github.io/Portafolio/",
};

export const about = profile.summary;

export const experiences = [
  {
    company: "Repuestia",
    location: "Venezuela · Demo en Vercel",
    role: "Full Stack · Directorio Automotriz",
    period: "2026 – Presente",
    points: [
      "Qué hice: Desarrollé un directorio web interactivo para la búsqueda y localización de autopartes y repuestos.",
      "Retos y Soluciones: Implementé un motor de búsqueda instantánea por código y nombre, sistema de filtrado geográfico por estado y enlaces directos de contacto (teléfono y WhatsApp) con los locales.",
      "Stack: React 19, Vite, Supabase, Vercel.",
    ],
    icon: "ShoppingBag",
    demoUrl: "https://repuestia-web.vercel.app",
    repoUrl: "https://github.com/victorx2/Repuestia",
  },
  {
    company: "Axones",
    location: "Planta de Empaque Flexible",
    role: "Full Stack · MES/ERP Architect",
    period: "Abr 2026 – Presente",
    points: [
      "Qué hice: Diseñé y construí un sistema integral de ejecución de manufactura (MES) y ERP especializado para plantas de empaque.",
      "Retos y Soluciones: Coordinar una arquitectura desacoplada moderna combinando Laravel 12 con una Progressive Web App (PWA) en React 19, capaz de gestionar en tiempo real los módulos de producción, control por áreas, inventario de almacén y generación de reportes operativos complejos. Despliegue híbrido mediante Cloudflare Pages y API en Render.",
      "Stack: Laravel 12, React 19 PWA, Cloudflare Pages, Render.",
    ],
    icon: "Cpu",
    logos: ["/logos/axones.png"],
    demoUrl: "https://axones.pages.dev/",
    repoUrl: "https://github.com/victorx2/Axones",
  },
  {
    company: "Plásticos La Dinastía",
    location: "Acarigua · Demo en nube",
    role: "Full Stack · Arquitecto de Sistemas",
    period: "2026",
    points: [
      "Qué hice: Desarrollé el MVP del sistema de operaciones para la planta, optimizando el flujo de trazabilidad industrial.",
      "Retos y Soluciones: Integrar un frontend dinámico con React 19 conectado a un backend de alto rendimiento en FastAPI, empaquetado en Docker y desplegado en Render. Se diseñó una demo accesible sin login, gestionando estratégicamente los tiempos de cold start (~1 min) propios de la infraestructura gratuita.",
      "Stack: React 19, FastAPI, Docker, Render.",
    ],
    icon: "Factory",
    logos: ["/logos/plasticos-dinastia.png"],
    demoUrl: "https://plasticos-la-disnatia.onrender.com",
    repoUrl: "https://github.com/victorx2/plasticos-la-disnatia",
  },
  {
    company: "ADF Jewelry · Antonio Freita",
    location: "Shopify · Dynasty Marketing",
    role: "E-Commerce · Shopify Theme (Bijou)",
    period: "2026",
    points: [
      "Qué hice: Realicé la personalización avanzada y desarrollo de temas para tienda e-commerce de joyería.",
      "Retos y Soluciones: Trabajé sobre un tema borrador aislado (#600020) usando Liquid y Shopify CLI para maquetar secciones comerciales a la medida (hero y grillas premium), garantizando un entorno de desarrollo seguro donde la tienda principal en vivo (Horizon) no sufriera ninguna interrupción.",
      "Stack: Shopify Liquid, Shopify CLI, tema Bijou.",
    ],
    icon: "ShoppingBag",
    logos: ["/logos/dynasty.png"],
  },
  {
    company: "Panadería La Dinastía",
    location: "Acarigua · Edificio La Dinastía",
    role: "Desarrollador Web",
    period: "2026",
    points: [
      "Qué hice: Construí una landing page corporativa y comercial con enfoque mobile-first.",
      "Retos y Soluciones: Desarrollé el sitio utilizando exclusivamente código nativo (HTML y CSS puro sin frameworks) para lograr un rendimiento de carga absoluto y una estética visual personalizada (\"estilo Amanecer\"). Se integraron CTAs directos para delivery, menús interactivos y conexión fluida con Instagram.",
      "Stack: HTML, CSS (sin frameworks).",
    ],
    icon: "Building2",
  },
  {
    company: "Help Acopio · Red de Acopio",
    location: "Venezuela · redacopiovenezuela.com",
    role: "Full Stack · Plataforma Humanitaria",
    period: "2026",
    points: [
      "Qué hice: Desarrollé una plataforma solidaria descentralizada de mapa interactivo y publicación de necesidades en Venezuela.",
      "Retos y Soluciones: Sincronizar un mapa interactivo utilizando React y Leaflet (con mapas de OpenStreetMap) conectado a un backend robusto en Express y MongoDB para el procesamiento dinámico de reportes y gestión a través de un panel administrativo seguro.",
      "Stack: React, Leaflet, Express, MongoDB, OpenStreetMap.",
    ],
    icon: "MapPin",
  },
  {
    company: "Millennium · INCAPOR",
    location: "Ova Vision · Railway",
    role: "Full Stack · Gestión Comercial / CxC",
    period: "Mar 2026 – Abr 2026",
    points: [
      "Qué hice: Diseñé y lancé el sistema web comercial para la gestión de cuentas por cobrar en calle (CxC).",
      "Retos y Soluciones: Automatizar la emisión de facturas, control de cobranzas, generación automatizada de documentos en PDF y un panel de control con métricas visuales mediante Chart.js.",
      "Stack: Laravel 12, PHP 8.2, MySQL, Tailwind CSS, Alpine.js, Railway.",
    ],
    icon: "Briefcase",
    logos: ["/logos/incapor.png"],
  },
  {
    company: "Dynasty Marketing",
    location: "dynastymarketinga.com",
    role: "Architect · Sitio Corporativo & CMS",
    period: "May 2026 – Presente",
    points: [
      "Qué hice: Arquitectura y desarrollo del sitio web corporativo de la agencia.",
      "Retos y Soluciones: Implementar un flujo de contenido moderno basado en Astro 5 acoplado a un CMS sin cabecera (no-code con Decap), asegurando tiempos de carga ultra rápidos, despliegue continuo en Vercel y una óptima optimización de SEO técnico.",
      "Stack: Astro 5, Decap CMS, Vercel.",
    ],
    icon: "Code2",
    logos: ["/logos/dynasty.png"],
  },
  {
    company: "Rodaindustria Maracay C.A.",
    location: "Santa Rosa · rodaindustriamaracay.com",
    role: "Full Stack · E-Commerce & Automation",
    period: "Oct 2025 – Abr 2026",
    points: [
      "Qué hice: Administré la infraestructura tecnológica industrial, e-commerce y flujos de automatización de la empresa.",
      "Retos y Soluciones: Sincronizar un e-commerce industrial en WooCommerce con sistemas ERP externos como Odoo y Alegra, además de configurar flujos automatizados de mensajería y atención mediante Kommo CRM y Meta Business.",
      "Stack: WooCommerce, Odoo, Alegra, Kommo CRM, Meta Business.",
    ],
    icon: "Building2",
  },
  {
    company: "TurifaDigital.org",
    location: "Orlando, Florida",
    role: "Full Stack & Transactional Systems Developer",
    period: "Abr 2025 – Oct 2025",
    points: [
      "Qué hice: Desarrollé la plataforma transaccional de sorteos masivos y selección automatizada de tickets/tokens para un cliente en Orlando, Florida.",
      "Retos y Soluciones: Diseñar una arquitectura de base de datos eficiente y lógica MVC propia para resistir picos elevados de tráfico y garantizar alta concurrencia y disponibilidad operativa 24/7 en la nube de AWS.",
      "Stack: PHP MVC, AWS, alta concurrencia 24/7.",
    ],
    icon: "Cloud",
  },
  {
    company: "SISPRE — Contraloría del Estado Aragua",
    location: "UPTA Federico Brito Figueroa",
    role: "Full Stack · Sistemas Presupuestarios",
    period: "2025 – 2026",
    points: [
      "Qué hice: Desarrollé el sistema informático institucional de gestión presupuestaria (SISPRE) para la Contraloría del Estado Aragua, el cual sirvió como tesis de grado para la carrera de Ingeniería Informática.",
      "Retos y Soluciones: Diseñar bajo una estructura PHP MVC limpia un sistema financiero que cumpliera de forma estricta con las normativas legales de auditoría, control riguroso de partidas y trazabilidad institucional.",
      "Stack: PHP MVC.",
    ],
    icon: "GraduationCap",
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
    institution: "UPTA Federico Brito Figueroa",
    degree: "Ingeniero Informático",
    period: "2020 – 2026 · Tesis SISPRE",
  },
];

export const skillCategories = [
  {
    name: "Core Backend",
    skills: ["PHP (Laravel / MVC)", "Python (FastAPI)", "Node.js (Express)", "React 19", "TypeScript", "API REST"],
  },
  {
    name: "Frontend & SSG",
    skills: ["Vite", "Astro 5", "Tailwind CSS", "Alpine.js", "Liquid"],
  },
  {
    name: "Infrastructure",
    skills: ["Docker", "AWS", "Vercel", "Render", "Railway", "GitHub Actions", "Nginx", "Supabase"],
  },
  {
    name: "Data",
    skills: ["MySQL", "MongoDB", "Postgres", "SQLAlchemy", "Mongoose", "Alembic"],
  },
  {
    name: "Automation & IA",
    skills: ["Cursor Pro", "Anthropic API", "MCP", "n8n", "Kommo CRM", "Albato"],
  },
  {
    name: "E-Commerce & ERP",
    skills: ["Shopify CLI", "WooCommerce", "Odoo ERP", "Alegra"],
  },
];

export const projects = [
  {
    slug: "repuestia",
    name: "Repuestia — Directorio de repuestos",
    period: "2026 – Presente",
    summary:
      "Directorio de autopartes con búsqueda, filtros por estado y contacto WhatsApp.",
    points: [
      "Qué hice: Desarrollé un directorio web interactivo para la búsqueda y localización de autopartes y repuestos.",
      "Retos y Soluciones: Implementé un motor de búsqueda instantánea por código y nombre, filtrado geográfico por estado y enlaces directos de contacto (teléfono y WhatsApp) con los locales.",
      "Stack: React 19, Vite, Supabase, Vercel.",
    ],
    demoUrl: "https://repuestia-web.vercel.app",
    repoUrl: "https://github.com/victorx2/Repuestia",
  },
  {
    slug: "axones",
    name: "Axones — MES/ERP Planta de Empaque",
    period: "Abr 2026 – Presente",
    summary:
      "MES/ERP industrial: producción, áreas, almacén y reportes con Laravel 12 + React PWA.",
    points: [
      "Qué hice: Diseñé y construí un sistema integral de ejecución de manufactura (MES) y ERP especializado para plantas de empaque.",
      "Retos y Soluciones: Arquitectura desacoplada Laravel 12 + React 19 PWA para producción, control por áreas, almacén y reportes en tiempo real. Despliegue híbrido: Cloudflare Pages + API en Render.",
      "Stack: Laravel 12, React 19 PWA, Cloudflare Pages, Render.",
    ],
    demoUrl: "https://axones.pages.dev/",
    repoUrl: "https://github.com/victorx2/Axones",
  },
  {
    slug: "plasticos-la-dinastia",
    name: "Plásticos La Dinastía — Operación de Planta",
    period: "2026 · Acarigua",
    summary:
      "MVP de operaciones de planta con trazabilidad industrial en React 19 + FastAPI.",
    points: [
      "Qué hice: Desarrollé el MVP del sistema de operaciones de planta con flujo de trazabilidad industrial.",
      "Retos y Soluciones: Frontend React 19 + backend FastAPI en Docker/Render; demo sin login gestionando el cold start (~1 min) de la infra gratuita.",
      "Stack: React 19, FastAPI, Docker, Render.",
    ],
    demoUrl: "https://plasticos-la-disnatia.onrender.com",
    repoUrl: "https://github.com/victorx2/plasticos-la-disnatia",
  },
  {
    slug: "adf-jewelry",
    name: "ADF Jewelry · Shopify Bijou",
    period: "2026",
    summary:
      "Tema Shopify Bijou (borrador) con Liquid/CLI: hero y grillas premium sin tocar Horizon.",
    points: [
      "Qué hice: Personalización avanzada y desarrollo de tema e-commerce para joyería bijou.",
      "Retos y Soluciones: Tema borrador aislado (#600020) con Liquid/CLI (hero y grillas premium) sin tocar la tienda Horizon en vivo.",
      "Stack: Shopify Liquid, Shopify CLI, tema Bijou.",
    ],
  },
  {
    slug: "panaderia-la-dinastia",
    name: "Panadería La Dinastía",
    period: "2026",
    summary:
      "Landing mobile-first estilo Amanecer en HTML/CSS puro con CTAs Delivery/Menú/IG.",
    points: [
      "Qué hice: Landing corporativa/comercial mobile-first con estilo Amanecer.",
      "Retos y Soluciones: HTML + CSS puro (sin frameworks) para carga máxima; CTAs Delivery/Menú/Instagram.",
      "Stack: HTML, CSS (sin frameworks).",
    ],
  },
  {
    slug: "help-acopio",
    name: "Help Acopio · Red de Acopio",
    period: "2026",
    summary:
      "Mapa solidario y publicación de necesidades en Venezuela (React, Leaflet, MongoDB).",
    points: [
      "Qué hice: Plataforma solidaria con mapa interactivo y publicación de necesidades en Venezuela.",
      "Retos y Soluciones: React + Leaflet (OSM) sincronizado con Express/MongoDB y panel admin seguro.",
      "Stack: React, Leaflet, Express, MongoDB, OpenStreetMap.",
    ],
  },
  {
    slug: "millennium-incaport",
    name: "Millennium · INCAPOR",
    period: "Mar 2026 – Abr 2026",
    summary:
      "CxC en calle: facturas, cobranza, PDFs y dashboard Chart.js en Laravel/Railway.",
    points: [
      "Qué hice: Sistema web comercial de cuentas por cobrar en calle (CxC).",
      "Retos y Soluciones: Facturas, cobranza, PDFs automatizados y dashboard Chart.js en Railway.",
      "Stack: Laravel 12, PHP 8.2, MySQL, Tailwind CSS, Alpine.js, Railway.",
    ],
  },
  {
    slug: "dynasty-marketing",
    name: "Dynasty Marketing · Astro 5 + Decap",
    period: "May 2026 – Presente",
    summary:
      "Sitio corporativo Astro 5 + Decap CMS, Vercel y SEO técnico.",
    points: [
      "Qué hice: Arquitectura y desarrollo del sitio corporativo de la agencia.",
      "Retos y Soluciones: Astro 5 + Decap CMS no-code, despliegue en Vercel y SEO técnico.",
      "Stack: Astro 5, Decap CMS, Vercel.",
    ],
  },
  {
    slug: "rodaindustria",
    name: "Rodaindustria E-Commerce",
    period: "Oct 2025 – Abr 2026",
    summary:
      "WooCommerce industrial sincronizado con Odoo/Alegra y automatización Kommo + Meta.",
    points: [
      "Qué hice: Infraestructura e-commerce industrial y automatización comercial.",
      "Retos y Soluciones: WooCommerce sincronizado con Odoo/Alegra; flujos Kommo CRM + Meta Business.",
      "Stack: WooCommerce, Odoo, Alegra, Kommo CRM, Meta Business.",
    ],
  },
  {
    slug: "turifadigital",
    name: "TurifaDigital.org",
    period: "Abr 2025 – Oct 2025",
    summary:
      "Plataforma de sorteos masivos en AWS con alta concurrencia 24/7.",
    points: [
      "Qué hice: Plataforma transaccional de sorteos masivos y selección de tickets/tokens (Orlando, FL).",
      "Retos y Soluciones: Arquitectura de BD y MVC propia para picos de tráfico y disponibilidad 24/7 en AWS.",
      "Stack: PHP MVC, AWS, alta concurrencia 24/7.",
    ],
  },
  {
    slug: "sispre",
    name: "SISPRE — Contraloría",
    period: "2025 – 2026",
    summary:
      "Sistema presupuestario institucional PHP MVC; tesis de Ingeniería Informática.",
    points: [
      "Qué hice: Sistema presupuestario institucional (SISPRE) para la Contraloría del Estado Aragua; tesis de Ingeniería Informática.",
      "Retos y Soluciones: PHP MVC limpio con auditoría, control de partidas y trazabilidad normativa.",
      "Stack: PHP MVC.",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs() {
  return projects.map((p) => p.slug);
}

export const alliances = [
  {
    name: "Dynasty Marketing",
    role: "Partner tecnológico",
    detail: "Sitios, e-commerce Shopify y sistemas MES/ERP para clientes de la agencia.",
  },
  {
    name: "Ova Vision",
    role: "Partner tecnológico",
    detail: "Sistemas comerciales y plataformas de negocio en producción (Millennium / INCAPOR).",
  },
  {
    name: "Sinergias técnicas · Yeremi",
    role: "Colaboración técnica",
    detail: "Apoyo cruzado en arquitectura, desarrollo y despliegue de sistemas.",
  },
];

export const services = [
  {
    title: "Arquitectura ERP / MES",
    description: "Laravel, FastAPI, React PWA y sistemas de planta listos para operación real.",
    icon: "Database",
  },
  {
    title: "Automatización CRM & Meta",
    description: "Kommo, Albato, agentes IA y canales WhatsApp / Instagram / Facebook.",
    icon: "Bot",
  },
  {
    title: "E-Commerce & Integraciones",
    description: "Shopify, WooCommerce, Odoo/Alegra y sync de catálogo en producción.",
    icon: "Code2",
  },
  {
    title: "Infraestructura & CI/CD",
    description: "Docker, AWS, Vercel, Render y pipelines sin deploys manuales.",
    icon: "Cloud",
  },
];

export const metrics = [
  {
    value: "10K+",
    label: "Líneas de código custom",
    detail: "Rodaindustria · WooCommerce",
  },
  {
    value: "3×",
    label: "Marcas con precios dinámicos",
    detail: "SKF · FAG · FSKG",
  },
  {
    value: "<1s",
    label: "Respuesta a lead en Meta",
    detail: "Kommo + AI Agents",
  },
  {
    value: "0%",
    label: "Pérdida de datos fiscales",
    detail: "Odoo + Alegra · Rodaindustria",
  },
  {
    value: "24/7",
    label: "Sorteos en vivo soportados",
    detail: "TurifaDigital.org",
  },
  {
    value: "0",
    label: "Deploys manuales",
    detail: "Dynasty · Vercel + Decap",
  },
  {
    value: "1",
    label: "Asistente IA + MCP en prod",
    detail: "Axones · MES/ERP Empaque",
  },
  {
    value: "2",
    label: "Demos de planta en vivo",
    detail: "Axones Pages · Plásticos Render",
  },
  {
    value: "Excel→",
    label: "Digitalización presupuestaria",
    detail: "SISPRE · Contraloría Aragua",
  },
];

export const availability = {
  status: "Disponible a media jornada",
  intro:
    "Estoy disponible para un proyecto adicional remoto. Diseño y construyo sistemas de operación real: ERP, CRM, e-commerce y automatización.",
  facts: [
    "Trabajo remoto, preferiblemente contratos de 3 meses o más.",
    "Cobro por proyecto o por retainer de arquitectura (no por hora suelta).",
    "Respondo en menos de 24 horas (zona América).",
  ],
  askFor: "Al contactarme, indícame: empresa, problema y plazo aproximado.",
};

export const highlightSkills = [
  "Laravel",
  "FastAPI",
  "React 19",
  "Astro 5",
  "Shopify",
  "Docker",
  "MCP",
  "MySQL",
];



