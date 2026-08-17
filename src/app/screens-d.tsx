import { useEffect, useMemo, useRef, useState } from "react";
import { REMATCH, SUGGESTIONS, type OwnerLite, type Suggestion } from "./data";
import { type AppCtx, Avatar, Chip, EnergyPaws, IcRadar, IcX, ScoreRing, Sticker } from "./ui";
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
const POOL: Suggestion[] = [...SUGGESTIONS, ...REMATCH];

interface Blip {
  key: string;
  dog: Suggestion["dog"];
  owner: OwnerLite;
  score: number;
  reasons: string[];
  bearing: number;
  dist: number;
  lat: number;
  lng: number;
}

function makeBlips(center: { lat: number; lng: number }): Blip[] {
  const picked = [...POOL].sort(() => Math.random() - 0.5).slice(0, 8);
  return picked.map((s, i) => {
    const bearing = Math.round(Math.random() * 359);
    const dist = Math.round(160 + Math.random() * 1750);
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

type SizeF = "all" | "Piccola" | "Media" | "Grande";
type EnergyF = "all" | "alta" | "bassa";

/* ---------- Radar di quartiere ---------- */
export function RadarScreen({ ctx, onClose }: { ctx: AppCtx; onClose: () => void }) {
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [gps, setGps] = useState<"locating" | "gps" | "estimated">("locating");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [blips, setBlips] = useState<Blip[]>([]);
  const [sel, setSel] = useState<Blip | null>(null);
  const [scanning, setScanning] = useState(true);
  const cancelled = useRef(false);

  /* filtri */
  const [view, setView] = useState<"radar" | "lista">("radar");
  const [maxDist, setMaxDist] = useState(2000);
  const [sizeF, setSizeF] = useState<SizeF>("all");
  const [energyF, setEnergyF] = useState<EnergyF>("all");
  const [minCompat, setMinCompat] = useState(false);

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

  /* filtri applicati */
  const filtered = useMemo(
    () =>
      blips.filter(
        (b) =>
          b.dist <= maxDist &&
          (sizeF === "all" || b.dog.size === sizeF) &&
          (energyF === "all" || (energyF === "alta" ? b.dog.energy >= 4 : b.dog.energy < 4)) &&
          (!minCompat || b.score >= 80)
      ),
    [blips, maxDist, sizeF, energyF, minCompat]
  );
  const activeFilters = (sizeF !== "all" ? 1 : 0) + (energyF !== "all" ? 1 : 0) + (minCompat ? 1 : 0);

  const pos = (b: Blip) => {
    const r = Math.min((b.dist / maxDist) * 42, 42);
    return {
      left: `${50 + r * Math.sin(toRad(b.bearing))}%`,
      top: `${50 - r * Math.cos(toRad(b.bearing))}%`,
    };
  };

  const nearest = useMemo(() => (filtered.length ? [...filtered].sort((a, b) => a.dist - b.dist)[0] : null), [filtered]);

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
          <p className="text-[11px] text-sage-300">Cani in zona · posizionamento satellitare</p>
        </div>
        <button onClick={onClose} aria-label="Chiudi radar" className="grid h-9 w-9 place-items-center rounded-sm border-2 border-pine-700 text-sage-300 transition-colors hover:border-lime-400 hover:text-lime-400">
          <IcX className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* stato GPS + vista */}
      <div className="flex items-center justify-between gap-2 px-4 pt-3">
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
        <div className="flex rounded-sm border-2 border-pine-700 p-0.5">
          {(["radar", "lista"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-[3px] px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider transition-colors ${view === v ? "bg-lime-400 text-pine-950" : "text-sage-300 hover:text-milk"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* corpo */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {view === "radar" ? (
          <div className="px-2 pt-2">
            <div className="relative mx-auto aspect-square w-full max-w-[300px] rounded-full border-2 border-pine-700 bg-pine-900 shadow-hard">
              {[100, 75, 50, 25].map((p) => (
                <div key={p} className="absolute rounded-full border border-pine-700/80" style={{ inset: `${(100 - p) / 2}%` }} />
              ))}
              <div className="absolute top-1/2 left-0 h-px w-full bg-pine-700/60" />
              <div className="absolute top-0 left-1/2 h-full w-px bg-pine-700/60" />
              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-lime-400">N</span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-sage-300/60">S</span>
              <span className="absolute top-1/2 left-2 -translate-y-1/2 font-mono text-[10px] font-bold text-sage-300/60">O</span>
              <span className="absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[10px] font-bold text-sage-300/60">E</span>
              <span className="absolute top-[26%] left-1/2 -translate-x-1/2 font-mono text-[8px] text-sage-300/50">{fmtDist(maxDist / 2)}</span>
              <span className="absolute top-[12%] left-1/2 -translate-x-1/2 font-mono text-[8px] text-sage-300/50">{fmtDist(maxDist)}</span>

              {!scanning && (
                <div
                  className="radar-sweep pointer-events-none absolute inset-0 rounded-full"
                  style={{ background: "conic-gradient(from 0deg, rgba(200,233,76,0.35), rgba(200,233,76,0.05) 70deg, transparent 90deg)" }}
                />
              )}

              <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <div className="blip-pulse grid h-9 w-9 place-items-center rounded-full border-2 border-lime-400 bg-pine-800">
                  <PawSolid className="h-4.5 w-4.5 text-lime-400" />
                </div>
                <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 font-mono text-[8px] font-bold uppercase tracking-wider text-lime-400">tu</span>
              </div>

              {!scanning &&
                filtered.map((b, i) => (
                  <button
                    key={b.key}
                    onClick={() => setSel(b)}
                    className="blip-in absolute z-20 -translate-x-1/2 -translate-y-1/2"
                    style={{ ...pos(b), animationDelay: `${i * 110}ms` }}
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

              {scanning && (
                <div className="absolute inset-0 grid place-items-center rounded-full">
                  <div className="text-center">
                    <IcRadar className="anim-spin-slow mx-auto h-10 w-10 text-lime-400" />
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sage-300">Scansione satelliti…</p>
                  </div>
                </div>
              )}

              {!scanning && filtered.length === 0 && (
                <div className="absolute inset-0 grid place-items-center rounded-full">
                  <p className="max-w-[70%] text-center text-[11.5px] font-semibold text-sage-300">
                    Nessun cane con questi filtri: allarga il raggio o rimuovi un filtro.
                  </p>
                </div>
              )}
            </div>
            <p className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-wider text-sage-300/60">
              {center.lat.toFixed(4)}°N · {center.lng.toFixed(4)}°E
            </p>
          </div>
        ) : (
          /* vista lista: visualizzazione degli animali in zona */
          <div className="space-y-2.5 px-4 pt-3 pb-2">
            {scanning && (
              <div className="grid place-items-center py-10">
                <IcRadar className="anim-spin-slow h-9 w-9 text-lime-400" />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sage-300">Scansione…</p>
              </div>
            )}
            {!scanning &&
              [...filtered].sort((a, b) => a.dist - b.dist).map((b, i) => (
                <article
                  key={b.key}
                  className="sticker-in flex items-center gap-3 rounded-md border-2 border-pine-700 bg-pine-900/80 p-2.5"
                  style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
                >
                  <Sticker src={ctx.photo(b.dog.id)} alt={b.dog.name} tone={b.dog.tone} className="h-14 w-14" tilt={i % 2 ? 3 : -3} />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-display text-[14.5px] leading-tight font-bold text-milk">
                      {b.dog.name}
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-lime-400">{fmtDist(b.dist)}</span>
                    </p>
                    <p className="text-[11px] text-sage-300">{b.dog.breed} · {b.dog.age} · {b.dog.temperament}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Chip tone="moss">{b.dog.size}</Chip>
                      <EnergyPaws level={b.dog.energy} />
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-center gap-1.5">
                    <ScoreRing score={b.score} size={46} />
                    <button
                      onClick={() => invite(b)}
                      className="rounded-sm border-2 border-lime-400 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-lime-400 transition-colors hover:bg-lime-400 hover:text-pine-950"
                    >
                      Proponi
                    </button>
                  </div>
                </article>
              ))}
            {!scanning && filtered.length === 0 && (
              <p className="rounded-sm border-2 border-dashed border-pine-700 bg-pine-900/60 p-4 text-center text-[12px] text-sage-300">
                Nessun cane trovato: prova ad allargare il raggio o rimuovere i filtri.
              </p>
            )}
          </div>
        )}
      </div>

      {/* filtri */}
      <div className="border-t-2 border-pine-700 bg-pine-900 px-4 pt-3 pb-2">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-sage-300">
            Filtri {activeFilters > 0 && <span className="text-lime-400">· {activeFilters} attiv{activeFilters === 1 ? "o" : "i"}</span>}
          </p>
          <span className="font-mono text-[10px] font-bold text-lime-400">
            {scanning ? "…" : `${filtered.length} cani`}
          </span>
        </div>

        {/* raggio */}
        <div className="mt-2 flex items-center gap-2.5">
          <span className="w-16 shrink-0 font-mono text-[9px] uppercase tracking-wider text-sage-300">Raggio</span>
          <input
            type="range" min={500} max={2000} step={500} value={maxDist}
            onChange={(e) => setMaxDist(Number(e.target.value))}
            className="flex-1 accent-[#c8e94c]"
            aria-label="Raggio di ricerca"
          />
          <span className="w-12 shrink-0 text-right font-mono text-[10px] font-bold text-milk">{fmtDist(maxDist)}</span>
        </div>

        {/* taglia / energia / compatibilità */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[9px] uppercase tracking-wider text-sage-300">Taglia</span>
          {(["all", "Piccola", "Media", "Grande"] as SizeF[]).map((s) => (
            <button
              key={s}
              onClick={() => setSizeF(s)}
              className={`rounded-sm border px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wide transition-colors ${sizeF === s ? "border-lime-400 bg-lime-400 text-pine-950" : "border-pine-700 text-sage-300 hover:border-lime-400/60 hover:text-milk"}`}
            >
              {s === "all" ? "Tutte" : s}
            </button>
          ))}
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[9px] uppercase tracking-wider text-sage-300">Energia</span>
          {(["all", "alta", "bassa"] as EnergyF[]).map((e) => (
            <button
              key={e}
              onClick={() => setEnergyF(e)}
              className={`rounded-sm border px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wide transition-colors ${energyF === e ? "border-lime-400 bg-lime-400 text-pine-950" : "border-pine-700 text-sage-300 hover:border-lime-400/60 hover:text-milk"}`}
            >
              {e === "all" ? "Tutta" : e === "alta" ? "Alta 4-5" : "Bassa 1-3"}
            </button>
          ))}
          <button
            onClick={() => setMinCompat((v) => !v)}
            className={`ml-auto flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wide transition-colors ${minCompat ? "border-lime-400 bg-lime-400 text-pine-950" : "border-pine-700 text-sage-300 hover:border-lime-400/60 hover:text-milk"}`}
            aria-pressed={minCompat}
          >
            <span className={`h-2 w-2 rounded-full ${minCompat ? "bg-pine-950" : "border border-sage-300/60"}`} />
            Compatibili ≥80%
          </button>
        </div>
      </div>

      {/* footer: selezione o azione */}
      <div className="border-t-2 border-pine-700 bg-pine-900 px-4 pt-3 pb-4">
        {!sel ? (
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold text-sage-200">
              {scanning ? "Ricerca in corso…" : (
                <>
                  <strong className="text-lime-400">{filtered.length}</strong> cani entro {fmtDist(maxDist)}
                  {nearest ? ` · il più vicino a ${fmtDist(nearest.dist)}` : ""}
                </>
              )}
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
          <div className="pop-in flex items-center gap-3">
            <Avatar name={sel.dog.name} tone={sel.dog.tone} img={ctx.photo(sel.dog.id)} />
            <div className="min-w-0 flex-1">
              <p className="font-display text-[15px] leading-tight font-bold text-milk">
                {sel.dog.name} · <span className="text-lime-400">{fmtDist(sel.dist)}</span>
              </p>
              <p className="truncate text-[11px] text-sage-300">{sel.dog.breed} · {sel.dog.temperament} · con {sel.owner.name}</p>
            </div>
            <button
              onClick={() => invite(sel)}
              className="shrink-0 rounded-sm border-2 border-lime-400 bg-lime-400 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-pine-950 shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Proponi incontro
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
