# Guía de archivos — Cómo modificar tu portafolio

Cada archivo tiene un rol concreto. Aquí se explica qué hace y qué tocar para cambiar contenido, estilos o estructura.

---

## Carpeta `app/`

### `app/layout.tsx`
**Qué hace:** Layout global: fuentes (Plus Jakarta Sans, JetBrains Mono), metadata del sitio y la “caja” donde se renderiza todo.

**Qué modificar tú:**
- **Título y descripción:** Cambia `metadata.title` y `metadata.description` (aparecen en la pestaña del navegador y en buscadores).
- **Idioma:** `lang="es"` está en `<html>`; si quieres inglés, pon `lang="en"`.
- **Otras fuentes:** Puedes cambiar `Plus_Jakarta_Sans` o `JetBrains_Mono` por otras de [Google Fonts](https://fonts.google.com/) importando desde `next/font/google` igual que ahora.

---

### `app/page.tsx`
**Qué hace:** Página principal: orden de las secciones y layout de 3 columnas (perfil | feed | servicios).

**Qué modificar tú:**
- **Orden de secciones:** En el centro están `AboutSection`, `ExperienceSection`, `SkillSection`, `ProjectsSection`, `EducationSection`. Cambia el orden de esas líneas para que aparezcan como quieras.
- **Quitar o añadir una sección:** Borra o comenta la línea del componente que no quieras (ej. `<ProjectsSection />`). Para añadir una nueva, crea el componente en `components/` y añade aquí algo como `<MiNuevaSection />` e impórtalo arriba.
- **Ancho de columnas:** Los números `lg:col-span-4`, `lg:col-span-5`, `lg:col-span-3` reparten el espacio. Puedes probar otros (por ejemplo 3-6-3) manteniendo que sumen 12.

---

### `app/globals.css`
**Qué hace:** Variables de color y clases globales (grid de fondo, cards tipo glass, botón con glow).

**Qué modificar tú:**
- **Colores:** En `:root` cambia:
  - `--background`: fondo general (ahora negro `#000000`).
  - `--foreground`: texto principal (ahora `#fafafa`).
  - `--card`: fondo de las cards (ahora `#09090b`).
  - `--accent`: azul de botones y acentos (ahora `#3b82f6`).
- **Grid de fondo:** Si no quieres el grid, en `page.tsx` quita la clase `bg-grid-pattern` del `<div>` principal.
- **Efecto del botón “Contactar”:** La clase `.btn-glow` define el brillo; puedes tocar los `box-shadow` en ese bloque para más o menos glow.

---

## Carpeta `lib/`

### `lib/data.ts`
**Qué hace:** Es la **única fuente de datos** del CV: perfil, contacto, experiencia, educación, habilidades, proyectos y servicios. Los componentes leen de aquí.

**Qué modificar tú (lo más habitual):**
- **Nombre y título:** `profile.name`, `profile.tagline`, `profile.title`, `profile.summary`.
- **Estadísticas:** `profile.stats` (Seguidores, Contactos, Visitas); puedes cambiar los números o las etiquetas.
- **Contacto:** `contact.phone`, `contact.email`, `contact.github`.
- **Experiencia:** En `experiences` cada objeto tiene `company`, `location`, `role`, `period`, `points` (array de frases), `icon` (`"Building2"`, `"Briefcase"`, `"TrendingUp"`). Añade un objeto nuevo para un trabajo más, o edita los que hay.
- **Educación:** En `education` cada objeto tiene `institution`, `degree`, `period`. Misma idea: editar o añadir.
- **Habilidades:** En `skillCategories` cada uno tiene `name` (ej. "Lenguajes") y `skills` (array de strings). Añade o quita categorías y skills.
- **Proyectos:** En `projects` cada uno tiene `name` y `description`.
- **Servicios:** En `services` cada uno tiene `title`, `description`, `icon` (`"Code2"`, `"Database"`, `"Bot"`, `"Cloud"`). No cambies los nombres de las propiedades; solo su contenido.

**Importante:** Mantén la misma estructura (mismos nombres de propiedades). Si añades un icono nuevo en experiencia o servicios, tiene que existir en el componente (Navbar, ProfileCard, ExperienceSection, ServicesWidget tienen un `iconMap` que mapea el string al icono de Lucide).

---

### `lib/ui.ts`
**Qué hace:** Constantes compartidas para no repetir código: estilo de iconos, clase de las cards de sección, viewport de animaciones y variantes de stagger.

**Qué modificar tú:**
- **Grosor de iconos:** `iconProps` y `iconPropsNav` llevan `strokeWidth: 1.5`. Puedes poner `1` o `2` si quieres trazos más finos o gruesos.
- **Aspecto de las cards de sección:** `sectionCardClassName` es la clase larga que usan About, Experiencia, Habilidades, etc. Si cambias el estilo de todas a la vez, edita aquí (por ejemplo más redondeado, otro borde).
- **Animaciones:** `viewportOnce` controla “animar solo una vez” al hacer scroll. `staggerContainer` y `staggerItem` afectan a la lista de experiencia (entrada escalonada). Puedes tocar los números (ej. `staggerChildren: 0.1`) para que sea más lento o rápido.

---

## Carpeta `components/`

Cada componente muestra una parte del portafolio y suele usar datos de `lib/data.ts` y estilos de `lib/ui.ts`.

### `Navbar.tsx`
**Qué hace:** Barra superior con logo “VC”, nombre y enlaces (Inicio, Mi Red, Empleos, Mensajes).

**Qué modificar tú:**
- **Texto del logo:** Donde pone "Víctor Carrillo" puedes cambiarlo.
- **Enlaces:** El array `navItems` tiene `href` y `label`. Puedes cambiar los textos o los `href` (ahora son `#inicio`, `#red`, etc.). Si quieres que un enlace vaya a otra página, pon por ejemplo `href="/contacto"` y crea esa ruta en `app/contacto/page.tsx` si hace falta.

---

### `ProfileCard.tsx`
**Qué hace:** Card izquierda: banner, avatar “VC”, nombre, tagline, descripción, botón Contactar, stats y enlaces Email/GitHub.

**Qué modificar tú:**
- **Avatar:** Ahora son las letras "VC" en un círculo. Para poner una foto, sustituye el `<div>` del avatar por `<img src="/tu-foto.jpg" alt="Víctor" className="h-20 w-20 rounded-full object-cover ..." />` y guarda la imagen en `public/`.
- **Botón Contactar:** El `href` usa `contact.phone`; al hacer clic abre la app de llamadas. Si quieres que sea un enlace a WhatsApp o a un formulario, cambia el `href` y el texto del botón.

Todo lo demás (nombre, tagline, stats, email, GitHub) se lee de `lib/data.ts`; no hace falta tocar el componente para cambiar esos textos.

---

### `AboutSection.tsx`
**Qué hace:** Sección “Acerca de” con el resumen profesional.

**Qué modificar tú:** El texto sale de `about` en `lib/data.ts` (que a su vez es `profile.summary`). Cambia `profile.summary` en `lib/data.ts` y se actualizará aquí.

---

### `ExperienceSection.tsx`
**Qué hace:** Lista de trabajos con empresa, rol, fechas y bullets.

**Qué modificar tú:** Todo el contenido viene de `experiences` en `lib/data.ts`. Para un trabajo nuevo, añade un objeto con `company`, `location`, `role`, `period`, `points`, `icon`. Los iconos permitidos en el componente son `Building2`, `Briefcase`, `TrendingUp` (están en el `iconMap` del archivo).

---

### `SkillSection.tsx`
**Qué hace:** Muestra las categorías de habilidades con chips.

**Qué modificar tú:** Los datos están en `skillCategories` en `lib/data.ts`. Añade o quita categorías y, dentro de cada una, strings en el array `skills`.

---

### `ProjectsSection.tsx`
**Qué hace:** Lista de proyectos con nombre y descripción.

**Qué modificar tú:** Los datos están en `projects` en `lib/data.ts`. Añade o edita objetos con `name` y `description`. Si quieres enlace a demo o repo, habría que añadir una propiedad `url` en `data.ts` y usarla en el componente (por ejemplo un `<a href={proj.url}>`).

---

### `EducationSection.tsx`
**Qué hace:** Lista de estudios (institución, título, periodo).

**Qué modificar tú:** Los datos están en `education` en `lib/data.ts`. Añade o edita objetos con `institution`, `degree`, `period`. La key en React usa `institution` y `degree` juntos para evitar duplicados cuando la misma universidad aparece dos veces.

---

### `ServicesWidget.tsx`
**Qué hace:** Columna derecha con las tarjetas de servicios que hacen flip 3D al pasar el mouse.

**Qué modificar tú:** Los datos están en `services` en `lib/data.ts`. Cada servicio tiene `title`, `description`, `icon`. Los iconos usados en el componente son `Code2`, `Database`, `Bot`, `Cloud`. Si quieres otro icono, añádelo en el `iconMap` del archivo importando el icono desde `lucide-react` y poniendo el mismo nombre en `data.ts`.

---

## Archivos de configuración (raíz de `victor-portfolio/`)

### `package.json`
**Qué hace:** Lista de dependencias y scripts (`npm run dev`, `npm run build`, etc.).

**Qué modificar tú:** Solo si añades librerías nuevas (`npm install algo` lo actualiza solo). No hace falta tocar nada para cambiar textos o estilos.

### `next.config.ts`
**Qué hace:** Configuración de Next.js; incluye `turbopack.root` para que el proyecto arranque bien desde esta carpeta.

**Qué modificar tú:** Normalmente no. Solo si más adelante añades dominios de imágenes, variables de entorno, etc.

### `tsconfig.json`
**Qué hace:** Opciones de TypeScript y el alias `@/` (que apunta a la raíz del proyecto).

**Qué modificar tú:** No suele hacer falta. El `@/` es lo que permite importar con `@/lib/data` en vez de `../../lib/data`.

### `postcss.config.mjs`, `eslint.config.mjs`
**Qué hace:** PostCSS para Tailwind y reglas de ESLint.

**Qué modificar tú:** No hace falta para cambios de contenido o de diseño.

---

## Resumen rápido: “¿Dónde cambio X?”

| Quiero cambiar…              | Archivo        |
|-----------------------------|----------------|
| Nombre, título, contacto, experiencia, educación, habilidades, proyectos, servicios | `lib/data.ts` |
| Colores o estilo global     | `app/globals.css` |
| Orden de secciones o layout | `app/page.tsx`   |
| Título de la pestaña / SEO | `app/layout.tsx` (metadata) |
| Texto del navbar o enlaces  | `components/Navbar.tsx` |
| Foto de perfil o botón Contactar | `components/ProfileCard.tsx` |
| Estilo de todas las cards de sección | `lib/ui.ts` (`sectionCardClassName`) |

Con esto puedes modificar tú mismo todo el contenido y la mayor parte del diseño sin tocar la lógica de los componentes.
