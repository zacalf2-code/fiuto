import { useEffect, useMemo, useRef, useState } from "react";
import { REMATCH, SUGGESTIONS, type OwnerLite, type Suggestion } from "./data";
import { type AppCtx, Avatar, Chip, IcChevR, IcPin, IcRadar, IcX, ScoreRing } from "./ui";
import { PawSolid } from "../components/icons";

/* ---------- geo-matematica ---------- */
const toRad = (d: number) => (d * Math.PI) / 180;
const toDeg = (r: number) => (r * 180) / Math.PI;

function haversine(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

function destPoint(o: { lat: number; lng: number }, bearingDeg: number, distM: number) {
  const R = 6371000;
  const br = toRad(bearingDeg);
  const d = distM / R;
  const lat1 = toRad(o.lat);
  const lng1 = toRad(o.lng);
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(br));
  const lng2 =
    lng1 +
    Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
  return { lat: toDeg(lat2), lng: ((toDeg(lng2) + 540) % 360) - 180 };
}

const DEFAULT_CENTER = { lat: 45.4875, lng: 9.1875 }; // Milano · Isola
const MAX_RANGE = 2000; // metri

interface Blip {
  key: string;
  dog: Suggestion["dog"];
  owner: OwnerLite;
  score: number;
  reasons: string[];
  bearing: number; // gradi da Nord
  dist: number; // metri
  lat: number;
  lng: number;
}

/* pool di cani noti (foto già mappate) */
const POOL: Suggestion[] = [...SUGGESTIONS, ...REMATCH];

function makeBlips(center: { lat: number; lng: number }): Blip[] {
  const picked = [...POOL].sort(() => Math.random() - 0.5).slice(0, 7);
  return picked.map((s, i) => {
    const bearing = Math.round(Math.random() * 359);
    const dist = Math.round(180 + Math.random() * (MAX_RANGE - 300));
    const p = destPoint(center, bearing, dist);
    return {
      key: `${s.id}-${i}`,
      dog: s.dog,
      owner: s.owner,
      score: s.score,
      reasons: s.reasons,
      bearing,
      dist: Math.round(haversine(center, p)),
      lat: p.lat,
      lng: p.lng,
    };
  });
}

const fmtDist = (m: number) => (m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`);

/* ---------- Radar di quartiere ---------- */
export function RadarScreen({ ctx, onClose }: { ctx: AppCtx; onClose: () => void }) {
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [gps, setGps] = useState<"locating" | "gps" | "estimated">("locating");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [blips, setBlips] = useState<Blip[]>([]);
  const [sel, setSel] = useState<Blip | null>(null);
  const [scanning, setScanning] = useState(true);
  const cancelled = useRef(false);

  const scan = () => {
    setScanning(true);
    setSel(null);
    setGps("locating");
    if (!("geolocation" in navigator)) {
      finishScan(DEFAULT_CENTER, "estimated", null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (cancelled.current) return;
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        finishScan(c, "gps", Math.round(pos.coords.accuracy));
      },
      () => {
        if (cancelled.current) return;
        finishScan(DEFAULT_CENTER, "estimated", null);
      },
      { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 }
    );
  };

  const finishScan = (c: { lat: number; lng: number }, mode: "gps" | "estimated", acc: number | null) => {
    setCenter(c);
    setGps(mode);
    setAccuracy(acc);
    setBlips(makeBlips(c));
    window.setTimeout(() => !cancelled.current && setScanning(false), 1400);
  };

  useEffect(() => {
    scan();
    return () => {
      cancelled.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* posizione dei blip in % (Nord in alto) */
  const pos = (b: Blip) => {
    const r = (b.dist / MAX_RANGE) * 42;
    return {
      left: `${50 + r * Math.sin(toRad(b.bearing))}%`,
      top: `${50 - r * Math.cos(toRad(b.bearing))}%`,
    };
  };

  const nearest = useMemo(() => (blips.length ? [...blips].sort((a, b) => a.dist - b.dist)[0] : null), [blips]);

  const invite = (b: Blip) => {
    const s: Suggestion = {
      id: `radar-${b.key}`,
      forDog: ctx.activeDog.id,
      dog: b.dog,
      owner: b.owner,
      score: b.score,
      distance: fmtDist(b.dist),
      reasons: b.reasons,
      slots: ["Oggi · 18:00", "Domani · 10:00", "Sabato · 16:00"],
    };
    ctx.propose(s, "Oggi · 18:00");
    onClose();
    ctx.goto("incontri");
  };

  return (
    <div className="absolute inset-0 z-[70] flex flex-col overflow-hidden bg-pine-950 paw-grid-light">
      {/* header */}
      <div className="flex items-center justify-between border-b-2 border-pine-700 px-4 py-3">
        <div>
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-lime-400">
            <IcRadar className="h-4 w-4" /> Radar di quartiere
          </p>
          <p className="text-[11px] text-sage-300">Posizionamento satellitare · compagni nel raggio di 2 km</p>
        </div>
        <button onClick={onClose} aria-label="Chiudi radar" className="grid h-9 w-9 place-items-center rounded-sm border-2 border-pine-700 text-sage-300 transition-colors hover:border-lime-400 hover:text-lime-400">
          <IcX className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* stato GPS */}
      <div className="flex items-center justify-between px-4 pt-3">
        <span
          className={`flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider ${
            gps === "gps"
              ? "border-lime-400/60 bg-lime-400/15 text-lime-400"
              : gps === "estimated"
                ? "border-amber-450/60 bg-amber-450/15 text-amber-450"
                : "border-sage-300/40 text-sage-300"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${gps === "gps" ? "bg-lime-400 pulse-dot" : gps === "estimated" ? "bg-amber-450" : "bg-sage-300 pulse-dot"}`} />
          {gps === "gps" ? `GPS attivo${accuracy ? ` · ±${accuracy} m` : ""}` : gps === "estimated" ? "Posizione stimata · Isola, MI" : "Localizzazione…"}
        </span>
        <span className="font-mono text-[9.5px] uppercase tracking-wider text-sage-300/70">
          {center.lat.toFixed(4)}°N · {center.lng.toFixed(4)}°E
        </span>
      </div>

      {/* piatto radar */}
      <div className="relative mx-auto mt-3 w-full max-w-[330px] flex-1 px-2">
        <div className="relative mx-auto aspect-square w-full max-w-[330px] rounded-full border-2 border-pine-700 bg-pine-900 shadow-hard">
          {/* anelli di portata */}
          {[100, 75, 50, 25].map((p) => (
            <div key={p} className="absolute rounded-full border border-pine-700/80" style={{ inset: `${(100 - p) / 2}%` }} />
          ))}
          {/* assi */}
          <div className="absolute top-1/2 left-0 h-px w-full bg-pine-700/60" />
          <div className="absolute top-0 left-1/2 h-full w-px bg-pine-700/60" />
          {/* punti cardinali */}
          <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-lime-400">N</span>
          <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-sage-300/60">S</span>
          <span className="absolute top-1/2 left-2 -translate-y-1/2 font-mono text-[10px] font-bold text-sage-300/60">O</span>
          <span className="absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[10px] font-bold text-sage-300/60">E</span>
          {/* etichette portata */}
          <span className="absolute top-[26%] left-1/2 -translate-x-1/2 font-mono text-[8px] text-sage-300/50">1 km</span>
          <span className="absolute top-[13%] left-1/2 -translate-x-1/2 font-mono text-[8px] text-sage-300/50">2 km</span>

          {/* fascio rotante */}
          {!scanning && (
            <div
              className="radar-sweep pointer-events-none absolute inset-0 rounded-full"
              style={{ background: "conic-gradient(from 0deg, rgba(200,233,76,0.35), rgba(200,233,76,0.05) 70deg, transparent 90deg)" }}
            />
          )}

          {/* centro: tu */}
          <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="blip-pulse grid h-9 w-9 place-items-center rounded-full border-2 border-lime-400 bg-pine-800">
              <PawSolid className="h-4.5 w-4.5 text-lime-400" />
            </div>
            <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 font-mono text-[8px] font-bold uppercase tracking-wider text-lime-400">tu</span>
          </div>

          {/* blip */}
          {!scanning &&
            blips.map((b, i) => (
              <button
                key={b.key}
                onClick={() => setSel(b)}
                className="blip-in absolute z-20 -translate-x-1/2 -translate-y-1/2"
                style={{ ...pos(b), animationDelay: `${i * 120}ms` }}
                aria-label={`${b.dog.name}, ${fmtDist(b.dist)}`}
              >
                <span className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border-2 shadow-hard-sm transition-transform hover:scale-110 ${sel?.key === b.key ? "border-lime-400 scale-110" : "border-pine-700"}`}>
                  <Avatar name={b.dog.name} tone={b.dog.tone} img={ctx.photo(b.dog.id)} size="sm" />
                  <span className="absolute right-0 bottom-0 grid h-3.5 w-3.5 place-items-center rounded-full border border-pine-950 bg-lime-400 font-mono text-[7px] font-bold text-pine-950">
                    {Math.round(b.score / 10)}
                  </span>
                </span>
              </button>
            ))}

          {/* scansione in corso */}
          {scanning && (
            <div className="absolute inset-0 grid place-items-center rounded-full">
              <div className="text-center">
                <IcRadar className="anim-spin-slow mx-auto h-10 w-10 text-lime-400" />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sage-300">Scansione satelliti…</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* footer: conteggio + azione */}
      <div className="border-t-2 border-pine-700 bg-pine-900 px-4 pt-3 pb-4">
        {!sel ? (
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold text-sage-200">
              {scanning ? "Ricerca in corso…" : <><strong className="text-lime-400">{blips.length}</strong> cani entro 2 km{nearest ? ` · il più vicino a ${fmtDist(nearest.dist)}` : ""}</>}
            </p>
            <button
              onClick={scan}
              disabled={scanning}
              className="flex items-center gap-1.5 rounded-sm border-2 border-lime-400 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-lime-400 transition-colors hover:bg-lime-400 hover:text-pine-950 disabled:opacity-40"
            >
              <IcRadar className={`h-3.5 w-3.5 ${scanning ? "anim-spin-slow" : ""}`} /> Riscansiona
            </button>
          </div>
        ) : (
          <div className="pop-in">
            <div className="flex items-center gap-3">
              <Avatar name={sel.dog.name} tone={sel.dog.tone} img={ctx.photo(sel.dog.id)} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg leading-tight font-extrabold text-milk">
                  {sel.dog.name} <span className="font-mono text-[11px] font-bold text-lime-400">{fmtDist(sel.dist)}</span>
                </p>
                <p className="text-[11.5px] text-sage-300">{sel.dog.breed} · {sel.dog.age} · con {sel.owner.name} ({sel.owner.rating}★)</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {sel.reasons.slice(0, 2).map((r) => <Chip key={r} tone="lime">{r}</Chip>)}
                </div>
              </div>
              <ScoreRing score={sel.score} size={52} />
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setSel(null)} className="flex-1 rounded-sm border-2 border-pine-700 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sage-300 transition-colors hover:border-sage-300">
                Indietro
              </button>
              <button onClick={() => invite(sel)} className="flex-[1.6] flex items-center justify-center gap-1.5 rounded-sm border-2 border-pine-950 bg-lime-400 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-pine-950 shadow-hard-sm transition-transform hover:-translate-y-0.5">
                <IcPin className="h-4 w-4" /> Proponi incontro <IcChevR className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
