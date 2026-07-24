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
    company: "Axones",
    location: "Planta de Empaque Flexible",
    role: "Full Stack · MES/ERP Architect",
    period: "Abr 2026 – Presente",
    points: [
      "Sistema de producción e inventario: API REST Laravel 12 + SPA React 19/TypeScript (PWA) con OT, tablero de programación y MES por área (impresión, laminación, corte, montaje, tintas).",
      "Compras, almacén, despacho, reportes PDF/Excel, roles por área y alertas operativas con CI/CD continuo.",
      "Demo pública en Cloudflare Pages + API en Render (entra en /; cold start 1–2 min). Resultado: MES/ERP operativo con recorrido de producto.",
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
      "Sistema operativo de planta (MVP): órdenes → programación → mezcla → extrusión → almacén → despacho → reportes.",
      "Monorepo React 19 (Vite/TypeScript) + FastAPI (Python); SQLite en demo / MySQL en prod. Deploy Docker all-in-one en Render (nginx + API).",
      "Demo pública sin login para validación comercial. Live: plasticos-la-disnatia.onrender.com (cold start ~1 min en free).",
    ],
    icon: "Factory",
    logos: ["/logos/plasticos-dinastia.png"],
    demoUrl: "https://plasticos-la-disnatia.onrender.com",
    repoUrl: "https://github.com/victorx2/plasticos-la-disnatia",
  },
  {
    company: "Repuestia",
    location: "Venezuela · Demo Vercel",
    role: "Full Stack · Directorio Automotriz",
    period: "2026 – Presente",
    points: [
      "Directorio B2C/B2B de repuestos: búsqueda por código o nombre, filtro por estado y locales cercanos para contactar por llamada o WhatsApp (sin precios en plataforma).",
      "Self-serve para repuesteros, catálogo por local, carga CSV y panel operador para importar locales y stock a granel.",
      "Monorepo React 19 + TypeScript + Vite + Supabase (Auth, Postgres, RLS). Demo: repuestia-web.vercel.app",
    ],
    icon: "ShoppingBag",
    demoUrl: "https://repuestia-web.vercel.app",
    repoUrl: "https://github.com/victorx2/Repuestia",
  },
  {
    company: "Dynasty Marketing Agency",
    location: "dynastymarketinga.com",
    role: "Systems & Web Architect",
    period: "May 2026 – Presente",
    points: [
      "Migración de HTML estático a Astro 5 modular: home, portafolio interactivo (15 casos) y panel /admin editable sin código.",
      "Decap CMS con login GitHub, preview y publicación automática vía commits; deploy continuo en Vercel con dominio custom.",
      "SEO técnico (sitemap, Open Graph, canonical) y OAuth serverless para edición no-code del equipo.",
    ],
    icon: "Code2",
    logos: ["/logos/dynasty.png"],
  },
  {
    company: "ADF Jewelry · Antonio Freita",
    location: "Shopify · Dynasty Marketing",
    role: "E-Commerce · Shopify Theme (Bijou)",
    period: "2026",
    points: [
      "Personalización del tema Bijou v1.2.3 (borrador) para joyería demi-fine ADF: hero, grillas tipo Tacori, craftsmanship e Instagram.",
      "Identidad visual #600020 (burdeos), logos/assets ADF en Liquid/CSS/JS; desarrollo con Shopify CLI (pull / dev / push).",
      "Solo storefront (tema). Horizon en vivo no se edita; publicar Bijou únicamente cuando esté listo.",
    ],
    icon: "ShoppingBag",
    logos: ["/logos/dynasty.png"],
  },
  {
    company: "Help Acopio · Red de Acopio",
    location: "Venezuela · redacopiovenezuela.com",
    role: "Full Stack · Plataforma Humanitaria",
    period: "2026",
    points: [
      "App full-stack para que centros publiquen suministros y ciudadanos los encuentren en mapa (estados, hospitales OSM, filtros).",
      "Rutas /mapa, /crear y /panel admin: React 19 + Leaflet | Node/Express + MongoDB + JWT + Multer.",
      "Modelo Centro con ubicación, contacto, suministros e imágenes; API geocode/hospitals y enfoque mobile-first.",
    ],
    icon: "MapPin",
  },
  {
    company: "Millennium · INCAPOR",
    location: "Ova Vision · Railway",
    role: "Full Stack · Gestión Comercial / CxC",
    period: "Mar 2026 – Abr 2026",
    points: [
      "App Laravel 12 de cuentas por cobrar en calle: maestros VE, facturas, cobranza (efectivo/pago móvil/transferencia), saldo a favor.",
      "Estado de cuenta y reportes PDF (DomPDF), dashboard Chart.js, roles admin/operational y asistente UI.",
      "Deploy Railway; UI marca Incapor. Repo ovavisionve/Millenium.",
    ],
    icon: "Briefcase",
    logos: ["/logos/incapor.png"],
  },
  {
    company: "Rodaindustria Maracay C.A.",
    location: "Santa Rosa · rodaindustriamaracay.com",
    role: "Full Stack · E-Commerce & Automation",
    period: "Oct 2025 – Abr 2026",
    points: [
      "Ecosistema digital operativo: catálogo WooCommerce (Avada), marcas SKF/FAG/FSKG, cotizador China y módulo de asesores técnicos.",
      "Migraciones ERP (Odoo/Alegra), mantenimiento del sitio corporativo y flujos de automatización con IA (Kommo, Meta, Albato).",
      "Resultado: migración fiscal sin pérdida y respuesta a leads Meta en <1s.",
    ],
    icon: "Building2",
  },
  {
    company: "TurifaDigital.org",
    location: "Orlando, Florida",
    role: "Full Stack & Transactional Systems Developer",
    period: "Abr 2025 – Oct 2025",
    points: [
      "Infraestructura PHP/JS para sorteos masivos: latencia controlada y operaciones críticas.",
      "Algoritmos de asignación numérica, participantes distribuidos y validación de pasarelas de pago.",
      "AWS optimizado para picos de concurrencia en sorteos en vivo 24/7.",
    ],
    icon: "Cloud",
  },
  {
    company: "SISPRE — Contraloría del Estado Aragua",
    location: "UPTA Federico Brito Figueroa",
    role: "Full Stack · Sistemas Presupuestarios",
    period: "2025 – 2026",
    points: [
      "Formulación y ejecución presupuestaria: partidas, compras, nómina, movimientos, ejecución y reportes PDF/Excel con control por roles.",
      "Sustitución de Excel por trazabilidad centralizada, dashboards Highcharts y pruebas de caja blanca.",
      "Tesis de grado / defensa para Ingeniero Informático.",
    ],
    icon: "GraduationCap",
  },
  {
    company: "iaTradeBot",
    location: "Colombia · Remoto",
    role: "Frontend Software Engineer · Financial Dashboard",
    period: "Feb 2025 – Abr 2025",
    points: [
      "Dashboards de trading en tiempo real con React.js y data-mocking para desacoplar frontend del backend.",
      "Auditorías de APIs, purge de legado y reducción de deuda técnica con Cursor.",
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
    name: "Repuestia — Directorio de repuestos",
    description:
      "Busca por código/nombre, filtra por estado y contacta locales (tel/WhatsApp). React 19, Vite, Supabase, Vercel.",
    period: "2026 – Presente",
    demoUrl: "https://repuestia-web.vercel.app",
    repoUrl: "https://github.com/victorx2/Repuestia",
  },
  {
    name: "Axones — MES/ERP Planta de Empaque",
    description:
      "Laravel 12 + React 19 PWA: producción, MES por área, almacén y reportes. Demo en Cloudflare Pages + API Render.",
    period: "Abr 2026 – Presente",
    demoUrl: "https://axones.pages.dev/",
    repoUrl: "https://github.com/victorx2/Axones",
  },
  {
    name: "Plásticos La Dinastía — Operación de Planta",
    description:
      "MVP React 19 + FastAPI en Docker/Render. Flujo planta trazable; demo sin login (cold start ~1 min).",
    period: "2026 · Acarigua",
    demoUrl: "https://plasticos-la-disnatia.onrender.com",
    repoUrl: "https://github.com/victorx2/plasticos-la-disnatia",
  },
  {
    name: "ADF Jewelry · Shopify Bijou",
    description:
      "Tema Bijou borrador (#600020): Liquid/CLI, hero y grillas premium. Horizon en vivo no se toca.",
    period: "2026",
  },
  {
    name: "Panadería La Dinastía",
    description:
      "Landing mobile-first (HTML + CSS único): estilo Amanecer, CTAs Delivery/Menú/IG. Sin frameworks.",
    period: "2026",
  },
  {
    name: "Help Acopio · Red de Acopio",
    description:
      "Mapa + publicación de necesidades (React/Leaflet + Express/MongoDB). Venezuela, OSM, panel admin.",
    period: "2026",
  },
  {
    name: "Millennium · INCAPOR",
    description:
      "CxC en calle: Laravel 12, facturas, cobranza, PDFs y dashboard Chart.js en Railway.",
    period: "Mar 2026 – Abr 2026",
  },
  {
    name: "Dynasty Marketing · Astro 5 + Decap",
    description: "Sitio corporativo con CMS no-code, Vercel y SEO técnico.",
    period: "May 2026 – Presente",
  },
  {
    name: "Rodaindustria E-Commerce",
    description: "WooCommerce industrial, Odoo/Alegra y automatización Kommo + Meta.",
    period: "Oct 2025 – Abr 2026",
  },
  {
    name: "TurifaDigital.org",
    description: "Plataforma transaccional de sorteos masivos en AWS con alta concurrencia 24/7.",
    period: "Abr 2025 – Oct 2025",
  },
  {
    name: "SISPRE — Contraloría",
    description: "Sistema presupuestario institucional PHP MVC; tesis de Ingeniería Informática.",
    period: "2025 – 2026",
  },
];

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
  status: "Capacidad parcial",
  format: "Contratos largos · Remoto",
  model: "Retainer arquitectura · No $/hora",
  response: "< 24h · Zona América",
  headline: "Si hay un sistema que debe ejecutarse sin intervención.",
  cta: "Hablemos: empresa + problema + plazo.",
  workWith: [
    "Founders y CTOs con operación real",
    "Contratos largos (≥ 3 meses) con stack que importa",
    "ERP, CRM, transaccional y automatización con datos críticos",
  ],
  workWithout: [
    "Solo una landing bonita sin arquitectura",
    "Presupuesto por hora junior sin alcance definido",
    "Mock eterno vendido como MVP",
  ],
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



