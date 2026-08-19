/* Configurazione OAuth Google (Google Identity Services)
 *
 * Per attivare l'OAuth REALE:
 *   1. Crea un progetto su https://console.cloud.google.com
 *   2. Abilita "Google Identity" e crea un Client ID OAuth 2.0 (tipo Web)
 *   3. Aggiungi l'origine di deploy tra le "Origini JavaScript autorizzate"
 *   4. Esponi la variabile: VITE_GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
 *
 * Senza client ID l'app usa una modalità demo locale (account chooser simulato):
 * nessun dato lascia il dispositivo.
 */
export const GOOGLE_CLIENT_ID: string =
  (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined) ?? "";

export const GOOGLE_DEMO_MODE = GOOGLE_CLIENT_ID.trim() === "";
