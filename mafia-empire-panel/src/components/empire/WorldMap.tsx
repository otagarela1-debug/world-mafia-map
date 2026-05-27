import { useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  ZoomableGroup,
} from "react-simple-maps";
import worldData from "@/assets/world-110m.json";
import { TERRITORIES, ROUTES, type Territory } from "@/lib/empire-data";

const STATUS_COLOR: Record<Territory["status"], string> = {
  dominado: "var(--gold)",
  guerra: "var(--blood)",
  infiltrado: "var(--emerald-cash)",
  neutro: "oklch(0.6 0.02 60)",
};

const RISK_COLOR: Record<string, string> = {
  baixo: "var(--emerald-cash)",
  médio: "var(--gold)",
  alto: "var(--blood)",
  crítico: "var(--blood)",
};

interface Props {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export function WorldMap({ selected, onSelect }: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const tByCoords = useMemo(() => new Map(TERRITORIES.map(t => [t.id, t])), []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 scanline pointer-events-none opacity-30 z-10" />
      {/* Compass */}
      <div className="absolute top-4 right-4 z-20 font-mono text-[10px] text-muted-foreground tracking-widest text-right">
        <div>LAT 00°00′N</div>
        <div>LNG 00°00′E</div>
        <div className="mt-1 text-blood">● TRANSMISSÃO SEGURA</div>
      </div>

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 145, center: [10, 25] }}
        style={{ width: "100%", height: "100%", background: "var(--ocean)" }}
      >
        <defs>
          <radialGradient id="oceanGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="oklch(0.28 0.03 240)" />
            <stop offset="100%" stopColor="oklch(0.14 0.02 240)" />
          </radialGradient>
          <filter id="goldGlow">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <rect x="-1000" y="-1000" width="3000" height="3000" fill="url(#oceanGlow)" />

        <ZoomableGroup center={[10, 20]} zoom={1} minZoom={1} maxZoom={5}>
          <Geographies geography={worldData as any}>
            {({ geographies }: any) =>
              geographies.map((geo: any) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: {
                      fill: "var(--land)",
                      stroke: "oklch(0.22 0.012 50)",
                      strokeWidth: 0.5,
                      outline: "none",
                    },
                    hover: { fill: "oklch(0.36 0.02 60)", outline: "none" },
                    pressed: { fill: "oklch(0.4 0.02 60)", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Routes */}
          {ROUTES.map(r => {
            const from = tByCoords.get(r.from);
            const to = tByCoords.get(r.to);
            if (!from || !to) return null;
            return (
              <Line
                key={r.id}
                from={from.coords}
                to={to.coords}
                stroke={RISK_COLOR[r.risk]}
                strokeWidth={1.2}
                strokeOpacity={0.75}
                className="route-dash"
                strokeLinecap="round"
              />
            );
          })}

          {/* Territories */}
          {TERRITORIES.map(t => {
            const isSel = selected === t.id;
            const isHov = hover === t.id;
            const c = STATUS_COLOR[t.status];
            return (
              <Marker
                key={t.id}
                coordinates={t.coords}
                onMouseEnter={() => setHover(t.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => onSelect(isSel ? null : t.id)}
                style={{ default: { cursor: "pointer" }, hover: { cursor: "pointer" }, pressed: { cursor: "pointer" } }}
              >
                {t.status !== "neutro" && (
                  <circle r={isSel ? 14 : 10} fill={c} opacity={0.15} />
                )}
                <circle
                  r={isSel ? 6 : isHov ? 5 : 4}
                  fill={c}
                  stroke="oklch(0.12 0.01 50)"
                  strokeWidth={1.5}
                  filter={isSel ? "url(#goldGlow)" : undefined}
                />
                {(isHov || isSel) && (
                  <g transform="translate(8, -8)">
                    <rect
                      x={0} y={-10} width={t.name.length * 5.5 + 12} height={18}
                      fill="oklch(0.12 0.012 50 / 0.92)"
                      stroke={c}
                      strokeWidth={0.5}
                      rx={2}
                    />
                    <text
                      x={6} y={2}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 10,
                        fill: c,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {t.name}
                    </text>
                  </g>
                )}
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-20 panel px-3 py-2 text-[10px] font-mono space-y-1">
        <div className="text-muted-foreground tracking-widest mb-1">LEGENDA</div>
        {(["dominado","infiltrado","guerra","neutro"] as const).map(s => (
          <div key={s} className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full" style={{ background: STATUS_COLOR[s] }} />
            <span className="uppercase tracking-wider">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
