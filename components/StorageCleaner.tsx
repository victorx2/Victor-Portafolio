"use client";

import { useEffect } from "react";

/**
 * Limpia TODAS las claves del portafolio en localStorage y sessionStorage
 * que no sean las actuales (vc_f, vc_v, vc_s).
 * Se ejecuta una sola vez al montar, antes del primer render visible.
 */
const VALID_KEYS = new Set(["vc_f", "vc_v", "vc_s"]);

export default function StorageCleaner() {
  useEffect(() => {
    // Borrar claves antiguas de localStorage
    const lsKeys = Object.keys(localStorage).filter(
      (k) => k.startsWith("vc_") && !VALID_KEYS.has(k)
    );
    lsKeys.forEach((k) => localStorage.removeItem(k));

    // Borrar TODO de sessionStorage del portafolio
    const ssKeys = Object.keys(sessionStorage).filter((k) => k.startsWith("vc_"));
    ssKeys.forEach((k) => sessionStorage.removeItem(k));

    if (lsKeys.length > 0 || ssKeys.length > 0) {
      console.log(`🧹 Storage limpiado: ${[...lsKeys, ...ssKeys].join(", ")}`);
    }
  }, []);

  return null;
}
