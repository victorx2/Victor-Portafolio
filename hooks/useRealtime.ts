"use client";

import { useEffect, useState, useCallback } from "react";

export interface RealtimeState {
  activeVisitors: number;
  totalFollowers: number;
  isConnected: boolean;
  hasFollowed: boolean;
  toggleFollow: () => void;
}

const KEY_FOLLOW  = "vc_f";   // "1" si el usuario sigue
const KEY_VID     = "vc_v";   // ID único del navegador
const KEY_SRV     = "vc_s";   // token del servidor para detectar reinicios
const WS_PORT     = 3001;

// Limpia TODAS las claves antiguas de versiones previas
const OLD_KEYS = [
  "vc_followed", "vc_vid", "vc_srv",
  "vc_portfolio_followed", "vc_session_id", "vc_server_token",
  "vc_visitor_id", "vc_ws_session", "vc_visitor",
];

// ─── Singleton WebSocket ─────────────────────────────────────────────────────
type Listener = (s: typeof gState) => void;
const gState    = { activeVisitors: 1, totalFollowers: 0, isConnected: false };
const listeners = new Set<Listener>();
let   sock: WebSocket | null = null;
let   booting  = false;
let   retryTimer: ReturnType<typeof setTimeout> | null = null;

function emit() { listeners.forEach((fn) => fn({ ...gState })); }

function clearOldKeys() {
  // Borrar claves antiguas de versiones previas
  OLD_KEYS.forEach((k) => {
    try { localStorage.removeItem(k); } catch { /**/ }
    try { sessionStorage.removeItem(k); } catch { /**/ }
  });
}

function getVid(serverToken: string): string {
  // Si el servidor cambió (reinicio), borrar el ID anterior
  if (localStorage.getItem(KEY_SRV) !== serverToken) {
    localStorage.setItem(KEY_SRV, serverToken);
    localStorage.removeItem(KEY_VID);
  }
  let vid = localStorage.getItem(KEY_VID);
  if (!vid) {
    vid = crypto.randomUUID?.() ?? `v${Date.now()}`;
    localStorage.setItem(KEY_VID, vid);
  }
  return vid;
}

function send(data: object) {
  if (sock?.readyState === WebSocket.OPEN) {
    sock.send(JSON.stringify(data));
  }
}

function connectWS() {
  if (booting) return;
  if (sock && sock.readyState <= 1) return; // CONNECTING o OPEN

  booting = true;
  const s = new WebSocket(
    `${location.protocol === "https:" ? "wss" : "ws"}://${location.hostname}:${WS_PORT}`
  );
  sock = s;

  s.onopen = () => {
    booting = false;
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
    gState.isConnected = true;
    emit();
  };

  s.onmessage = ({ data }) => {
    try {
      const msg = JSON.parse(data as string);
      if (msg.type === "hello") {
        send({ type: "register", vid: getVid(msg.token) });
      } else if (msg.type === "state") {
        gState.activeVisitors = msg.visitors ?? 1;
        gState.totalFollowers = msg.followers ?? 0;
        emit();
      }
    } catch { /**/ }
  };

  s.onclose = () => {
    booting = false; sock = null;
    gState.isConnected = false;
    emit();
    retryTimer = setTimeout(connectWS, 4000);
  };

  s.onerror = () => { booting = false; s.close(); };
}

// ─── Hook ────────────────────────────────────────────────────────────────────
export function useRealtime(): RealtimeState {
  const [snap,       setSnap]       = useState({ ...gState });
  const [hasFollowed, setHasFollowed] = useState(false);

  useEffect(() => {
    clearOldKeys();
    queueMicrotask(() => {
      setHasFollowed(localStorage.getItem(KEY_FOLLOW) === "1");
    });
  }, []);

  useEffect(() => {
    const fn: Listener = (s) => setSnap({ ...s });
    listeners.add(fn);
    connectWS();
    queueMicrotask(() => {
      setSnap({ ...gState });
    });
    return () => {
      listeners.delete(fn);
    };
  }, []);

  const toggleFollow = useCallback(() => {
    setHasFollowed((prev) => {
      const next = !prev;
      if (next) { localStorage.setItem(KEY_FOLLOW, "1"); send({ type: "follow" }); }
      else       { localStorage.removeItem(KEY_FOLLOW);   send({ type: "unfollow" }); }
      return next;
    });
  }, []);

  return {
    activeVisitors: snap.activeVisitors,
    totalFollowers: snap.totalFollowers,
    isConnected:    snap.isConnected,
    hasFollowed,
    toggleFollow,
  };
}
