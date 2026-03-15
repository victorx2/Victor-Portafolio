import { WebSocketServer, WebSocket } from "ws";
import { IncomingMessage } from "http";
import { Socket } from "net";

interface PortfolioState {
  activeVisitors: number;
  totalFollowers: number;
}

interface ClientMessage {
  type: "follow" | "ping";
}

interface ServerMessage {
  type: "state";
  data: PortfolioState;
}

// Estado global persistente durante el ciclo de vida del servidor
const state: PortfolioState = {
  activeVisitors: 0,
  totalFollowers: 0,
};

// Conjunto de clientes activos
const clients = new Set<WebSocket>();

let wss: WebSocketServer | null = null;

function broadcast(msg: ServerMessage) {
  const payload = JSON.stringify(msg);
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

export function getOrCreateWSS(
  server: import("http").Server
): WebSocketServer {
  if (wss) return wss;

  wss = new WebSocketServer({ noServer: true });

  server.on(
    "upgrade",
    (req: IncomingMessage, socket: Socket, head: Buffer) => {
      const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
      if (url.pathname === "/api/socket") {
        wss!.handleUpgrade(req, socket, head, (ws) => {
          wss!.emit("connection", ws, req);
        });
      } else {
        socket.destroy();
      }
    }
  );

  wss.on("connection", (ws: WebSocket) => {
    clients.add(ws);
    state.activeVisitors = clients.size;

    // Envía el estado actual al nuevo visitante
    ws.send(
      JSON.stringify({ type: "state", data: { ...state } } satisfies ServerMessage)
    );

    // Notifica a todos el nuevo conteo
    broadcast({ type: "state", data: { ...state } });

    ws.on("message", (raw) => {
      try {
        const msg = JSON.parse(raw.toString()) as ClientMessage;
        if (msg.type === "follow") {
          state.totalFollowers += 1;
          broadcast({ type: "state", data: { ...state } });
        }
      } catch {
        // mensaje inválido, ignorar
      }
    });

    ws.on("close", () => {
      clients.delete(ws);
      state.activeVisitors = clients.size;
      broadcast({ type: "state", data: { ...state } });
    });

    ws.on("error", () => {
      clients.delete(ws);
      state.activeVisitors = clients.size;
    });
  });

  return wss;
}
