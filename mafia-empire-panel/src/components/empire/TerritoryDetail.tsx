import { TERRITORIES } from "@/lib/empire-data";

export function TerritoryDetail({ id }: { id: string | null }) {
  const t = TERRITORIES.find(x => x.id === id);

  if (!t) {
    return (
      <div className="panel p-6 h-full flex flex-col items-center justify-center text-center">
        <div className="stamp mb-3">DOSSIÊ</div>
        <p className="text-sm text-muted-foreground max-w-xs">
          Selecione um território no mapa ou na lista para abrir o dossiê confidencial.
        </p>
      </div>
    );
  }

  const accent =
    t.status === "dominado" ? "var(--gold)" :
    t.status === "guerra" ? "var(--blood)" :
    t.status === "infiltrado" ? "var(--emerald-cash)" : "oklch(0.6 0.02 60)";

  return (
    <div className="panel h-full flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <span style={{ color: accent }}>◉</span>
          <h3 className="text-sm">Dossiê — {t.name}</h3>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground tracking-widest">#{t.id.toUpperCase()}</span>
      </div>
      <div className="p-5 space-y-4 overflow-y-auto">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Cidade · País</div>
          <div className="display text-3xl leading-tight">{t.name}</div>
          <div className="text-sm text-muted-foreground">{t.country} · {t.business}</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Metric label="Capo" value={t.capo} />
          <Metric label="Status" value={t.status} accent={accent} upper />
          <Metric label="Receita/sem" value={`$${(t.weekly/1_000_000).toFixed(2)}M`} accent="var(--emerald-cash)" />
          <Metric label="Calor (heat)" value={`${t.heat}/100`} accent="var(--blood)" />
        </div>

        <div>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
            <span>Influência</span><span>{t.influence}%</span>
          </div>
          <div className="h-2 bg-muted overflow-hidden rounded-sm">
            <div className="h-full" style={{ width: `${t.influence}%`, background: accent }} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
            <span>Calor policial</span><span>{t.heat}%</span>
          </div>
          <div className="h-2 bg-muted overflow-hidden rounded-sm">
            <div className="h-full bg-blood-gradient" style={{ width: `${t.heat}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button className="bg-blood-gradient text-accent-foreground py-2 text-xs display tracking-widest shadow-blood hover:brightness-110 transition">
            Enviar Soldados
          </button>
          <button className="bg-gold-gradient text-primary-foreground py-2 text-xs display tracking-widest shadow-gold hover:brightness-110 transition">
            Subornar
          </button>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, accent, upper }: { label: string; value: string; accent?: string; upper?: boolean }) {
  return (
    <div className="bg-muted/40 border border-border p-2.5 rounded-sm">
      <div className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">{label}</div>
      <div
        className={`mt-0.5 text-sm display ${upper ? "uppercase" : ""}`}
        style={{ color: accent ?? "var(--foreground)" }}
      >
        {value}
      </div>
    </div>
  );
}
