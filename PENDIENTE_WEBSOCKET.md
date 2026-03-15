# 🔧 PENDIENTE — WebSocket: Contador de Visitas y Seguidores

## Estado actual
El sistema WebSocket está **implementado y funcional**, pero presenta dos problemas pendientes de resolver.

---

## Problema 1 — Visitas muestra 2 siendo 1 solo visitante

### Causa identificada
El `localStorage` del navegador acumuló **2 IDs distintos** de versiones anteriores del hook durante el desarrollo iterativo. El servidor los cuenta como 2 visitantes distintos aunque seas la misma persona.

### Solución (ejecutar en DevTools → Console)
```javascript
for (const key of Object.keys(localStorage)) {
  if (key.startsWith("vc")) localStorage.removeItem(key);
}
for (const key of Object.keys(sessionStorage)) {
  if (key.startsWith("vc")) sessionStorage.removeItem(key);
}
console.log("✅ Limpio"); location.reload();
```

### Por qué pasa
Durante el desarrollo se cambiaron los nombres de las claves varias veces:
- `vc_portfolio_followed` → `vc_followed` → `vc_f`
- `vc_session_id` → `vc_visitor_id` → `vc_vid` → `vc_v`
- `vc_server_token` → `vc_srv` → `vc_s`

El `StorageCleaner` en `layout.tsx` limpia las conocidas, pero si hay una clave con nombre inesperado, persiste.

---

## Problema 2 — Error de hydration (`bis_skin_checked`)

### Causa identificada
Una **extensión del navegador** (Bitdefender Wallet, Honey, o similar) inyecta el atributo `bis_skin_checked="1"` en todos los `<div>` del DOM antes que React hidrate. React detecta la diferencia con el HTML del servidor y lanza el warning.

### Solución permanente
Deshabilitar la extensión para `localhost` y `192.168.0.189`:
1. Clic en el ícono de la extensión en la barra del navegador
2. Buscar "Excluir sitio" / "Desactivar para este sitio" / "Whitelist"
3. Agregar: `localhost` y/o `192.168.0.189`

### Solución temporal (ya aplicada)
`suppressHydrationWarning` en los componentes afectados — es un parche que silencia el warning pero no elimina la causa.

---

## Arquitectura implementada (referencia)

```
Navegador A (todas las pestañas comparten 1 vid)
    │
    └──► ws://localhost:3001  (ws-server.mjs)
              │
              ├── Protocolo:
              │   S→C: { type:"hello", token }        (al conectar)
              │   C→S: { type:"register", vid }        (ID único del navegador)
              │   C→S: { type:"follow" | "unfollow" }
              │   S→C: { type:"state", visitors, followers }
              │
              └── Estado en memoria:
                  { visitors: N, followers: N }
```

### Archivos del sistema WebSocket

| Archivo | Descripción |
|---|---|
| `ws-server.mjs` | Servidor WebSocket independiente, puerto 3001 |
| `hooks/useRealtime.ts` | Hook React singleton, una conexión por pestaña |
| `components/ProfileCard.tsx` | Muestra stats en tiempo real + botón Seguir |
| `app/profile/page.tsx` | Idem en la página de perfil |
| `components/StorageCleaner.tsx` | Limpia claves obsoletas de localStorage al montar |

### Claves de localStorage vigentes

| Clave | Valor | Descripción |
|---|---|---|
| `vc_f` | `"1"` o ausente | Si el usuario sigue el perfil |
| `vc_v` | UUID | ID único del navegador/dispositivo |
| `vc_s` | UUID | Token del servidor (detecta reinicios) |

---

## Cómo arrancar el proyecto completo

```powershell
# Terminal 1 — Servidor WebSocket
cd "Victor Portafolio\victor-portfolio"
node ws-server.mjs

# Terminal 2 — Next.js
cd "Victor Portafolio\victor-portfolio"
npm run dev
```

> ⚠️ Cada vez que se reinicia `ws-server.mjs`, el token cambia y los clientes regeneran su `vid` automáticamente. El contador de seguidores (`followers`) se resetea a 0 al reiniciar el servidor (vive en memoria, no en base de datos).

---

## Mejora futura sugerida

Para hacer el contador de seguidores **persistente entre reinicios** del servidor, se podría agregar un archivo JSON simple como almacenamiento:

```javascript
// En ws-server.mjs
import { readFileSync, writeFileSync } from "fs";

function loadState() {
  try { return JSON.parse(readFileSync("ws-state.json", "utf8")); }
  catch { return { followers: 0 }; }
}

function saveState() {
  writeFileSync("ws-state.json", JSON.stringify({ followers: state.followers }));
}
```

---

*Generado el 22/02/2026 — Portafolio Víctor A. Carrillo B.*
