# Prompt del proyecto: Víctor Carrillo — Dark Luxury Portfolio

Identidad: **Full Stack Engineer & AI Automation Specialist**. Fusión de estructura tipo LinkedIn con estética **Dark Luxury** y animaciones avanzadas.

---

## PROMPT COMPLETO (copiar y pegar)

```
PROYECTO: Portafolio Víctor Carrillo — Dark Luxury (estructura LinkedIn + estética premium oscura).

IDENTIDAD
- Nombre: Víctor Carrillo
- Tagline: Full Stack Engineer & AI Automation Specialist
- Propuesta de valor: Transformo procesos empresariales mediante arquitectura de software robusta (Next.js/PHP) e integración de IA de vanguardia.
- Sector: Tech / AI & Software Architecture
- Tipo de web: Personal (Freelancer de Élite) con toques Tech/Startup

ESTÉTICA VISUAL (Dark Luxury)
- Fondo: #000000 | Cards: #09090B | Acento: Azul Eléctrico #3B82F6 con glow
- Tipografía: Plus Jakarta Sans (títulos), JetBrains Mono (detalles técnicos)
- Componentes: layout 3 columnas tipo LinkedIn + Glassmorphism + Flip Cards 3D
- Iconografía: exclusivamente lucide-react con strokeWidth={1.5}; no emojis
- Efectos: backdrop-blur, bordes que brillan al hover, botón CTA con glow pulsante, grid sutil de fondo

STACK
- Next.js 16 (App Router), TypeScript, Tailwind CSS 4, framer-motion, lucide-react
- Fuentes: Plus_Jakarta_Sans, JetBrains_Mono (next/font/google)
- Datos centralizados en lib/data.ts (perfil, contact, about, experiences con points, education, skillCategories, services)

COMPONENTES
1. Navbar: glass/blur, logo "VC", Inicio/Mi Red/Empleos/Mensajes, lucide strokeWidth 1.5
2. ProfileCard: dark, banner gradiente acento, avatar "VC", tagline, botón Contactar con glow pulsante, stats, enlaces Email/GitHub
3. AboutSection / ExperienceSection / SkillSection / ProjectsSection / EducationSection: glass cards, borde glow al hover, JetBrains Mono en detalles
4. ExperienceSection: timeline con points por trabajo (Rodaindustria, Freelance Orlando, latradebot)
5. SkillSection: estilo dashboard futurista, categorías con chips, Cpu icon
6. ServicesWidget: Flip Cards 3D (framer-motion rotateY) para Full Stack, ERP/CRM, AI Agent, Cloud Infrastructure

DATOS (lib/data.ts)
- profile: name, tagline, title, summary, stats (Users, UserPlus, Eye)
- contact: phone, email, github
- experiences: company, location, role, period, points[], icon
- education: institution, degree, period (Bachillerato, T.S.U 2020-2025, Ingeniería 2020-Presente)
- skillCategories: Lenguajes, Frameworks, IA, Backend & DB, Infraestructura, Sistemas Empresariales
- services: Full Stack Development, Implementación ERP/CRM, AI Agent Integration, Cloud Infrastructure (Code2, Database, Bot, Cloud)

CONFIGURACIÓN
- globals.css: --background #000, --card #09090B, --accent #3B82F6, --accent-glow, .bg-grid-pattern, .glass-card, .btn-glow
- next.config: turbopack.root = process.cwd()
- layout: Plus Jakarta Sans + JetBrains Mono, suppressHydrationWarning en html/body

CÓMO EJECUTAR
cd victor-portfolio && npm install && npm run dev → http://localhost:3000
```

---

## Resumen en una frase

Portafolio Dark Luxury para Víctor Carrillo: estructura 3 columnas tipo LinkedIn, paleta oscura (#000 / #09090B), acento azul eléctrico (#3B82F6) con glow, Plus Jakarta Sans + JetBrains Mono, Glassmorphism, Flip Cards 3D en servicios, lucide-react strokeWidth 1.5 y datos del CV en lib/data.ts.
