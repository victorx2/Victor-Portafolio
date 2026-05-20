/**
 * Servidor WebSocket — Portafolio Víctor Carrillo
 * Puerto 3001  |  node ws-server.mjs
 *
 * Protocolo:
 *   S→C  { type:"hello", token }           al conectar
 *   C→S  { type:"register", vid }          ID único del navegador
 *   C→S  { type:"follow" | "unfollow" }
 *   S→C  { type:"state", visitors, followers }
 */
import { WebSocketServer, WebSocket } from "ws";
import { randomUUID } from "crypto";

const PORT  = 3001;
const TOKEN = randomUUID(); // token único de esta instancia del servidor

const state = { visitors: 0, followers: 0 };

// vid → WebSocket  (1 vid = 1 navegador, sin importar cuántas pestañas)
const sessions = new Map();

const wss = new WebSocketServer({ port: PORT });

function broadcast() {
  const msg = JSON.stringify({ type: "state", ...state });
  sessions.forEach((ws) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(msg);
  });
}

wss.on("connection", (ws) => {
  let vid = null;

  // Saludar inmediatamente con el token del servidor
  ws.send(JSON.stringify({ type: "hello", token: TOKEN }));

  ws.on("message", (raw) => {
    try {
      const msg = JSON.parse(raw.toString());

      if (msg.type === "register" && msg.vid) {
        // Si ya existe esa vid (otra pestaña del mismo navegador), reemplazar
        if (sessions.has(msg.vid)) {
          const old = sessions.get(msg.vid);
          if (old !== ws) old.terminate();
        }
        vid = msg.vid;
        sessions.set(vid, ws);
        state.visitors = sessions.size;

        // Enviar estado actual solo a este cliente
        ws.send(JSON.stringify({ type: "state", ...state }));
        broadcast();
        console.log(`[WS] ${new Date().toLocaleTimeString()}  vid:${vid.slice(0, 8)}…  visitantes:${sessions.size}`);
      }

      if (msg.type === "follow") {
        state.followers += 1;
        broadcast();
        console.log(`[WS] follow  seguidores:${state.followers}`);
      }

      if (msg.type === "unfollow") {
        state.followers = Math.max(0, state.followers - 1);
        broadcast();
        console.log(`[WS] unfollow  seguidores:${state.followers}`);
      }
    } catch { /* ignorar */ }
  });

  ws.on("close", () => {
    if (vid && sessions.get(vid) === ws) {
      sessions.delete(vid);
      state.visitors = sessions.size;
      broadcast();
      console.log(`[WS] close ${new Date().toLocaleTimeString()}  vid:${vid.slice(0, 8)}…  visitantes:${sessions.size}`);
    }
  });

  ws.on("error", () => {
    if (vid && sessions.get(vid) === ws) {
      sessions.delete(vid);
      state.visitors = sessions.size;
    }
  });
});

console.log(`\n[WS] WebSocket en ws://localhost:${PORT}`);
console.log(`[WS] token: ${TOKEN.slice(0, 8)}…\n`);
