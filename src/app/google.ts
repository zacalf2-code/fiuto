/* Integrazione Google Identity Services (GIS) — OAuth reale quando configurato */

interface GisCredentialResponse { credential: string }
interface GisPromptMoment { getReason?: () => string }
interface GisAccounts {
  id: {
    initialize: (cfg: { client_id: string; callback: (r: GisCredentialResponse) => void }) => void;
    prompt: (cb?: (m: GisPromptMoment) => void) => void;
  };
}
declare global {
  interface Window { google?: { accounts: GisAccounts } }
}

export interface GoogleAccount { name: string; email: string; picture?: string }

let gisPromise: Promise<void> | null = null;

export function loadGis(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!gisPromise) {
    gisPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { gisPromise = null; reject(new Error("GIS non raggiungibile")); };
      document.head.appendChild(s);
    });
  }
  return gisPromise;
}

export function decodeJwt(token: string): Partial<GoogleAccount> | null {
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json) as Partial<GoogleAccount> & { email?: string };
  } catch {
    return null;
  }
}

/** Avvia il prompt One-Tap di Google e risolve con l'account autenticato. */
export async function startGoogleSignIn(clientId: string, timeoutMs = 9000): Promise<GoogleAccount> {
  await loadGis();
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) { settled = true; reject(new Error("timeout")); }
    }, timeoutMs);

    try {
      window.google!.accounts.id.initialize({
        client_id: clientId,
        callback: (resp) => {
          if (settled) return;
          const p = decodeJwt(resp.credential);
          if (!p?.email) { settled = true; window.clearTimeout(timer); reject(new Error("token non valido")); return; }
          settled = true;
          window.clearTimeout(timer);
          resolve({ name: p.name ?? p.email, email: p.email, picture: p.picture });
        },
      });
      window.google!.accounts.id.prompt((moment) => {
        const reason = moment?.getReason?.() ?? "";
        const failed = ["popup_closed", "user_cancel", "tap_outside", "popup_failed_to_open", "issuing_failed", "unknown_reason"].includes(reason);
        if (failed && !settled) { settled = true; window.clearTimeout(timer); reject(new Error(reason || "prompt non disponibile")); }
      });
    } catch (e) {
      if (!settled) { settled = true; window.clearTimeout(timer); reject(e as Error); }
    }
  });
}
