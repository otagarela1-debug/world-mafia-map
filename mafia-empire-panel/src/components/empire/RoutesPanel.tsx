import { ROUTES, TERRITORIES } from "@/lib/empire-data";

const RISK_BADGE: Record<string, string> = {
  baixo: "text-cash border-[var(--emerald-cash)]/40",
  médio: "text-gold border-[var(--gold)]/40",
  alto: "text-blood border-[var(--blood)]/50",
  crítico: "text-blood border-[var(--blood)]/80 bg-[var(--blood)]/10",
};

export function RoutesPanel() {
  const map = new Map(TERRITORIES.map(t => [t.id, t]));
  return (
    <div className="panel flex flex-col">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <span className="text-blood">↯</span>
          <h3 className="text-sm">Rotas Ativas</h3>
        </div>
        <span className="stamp">CLASSIFICADO</span>
      </div>
      <div className="divide-y divide-border">
        {ROUTES.map(r => {
          const f = map.get(r.from)!;
          const t = map.get(r.to)!;
          return (
            <div key={r.id} className="px-4 py-3 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="display text-sm">{f.name}</span>
                <span className="text-blood">━━▶</span>
                <span className="display text-sm">{t.name}</span>
                <span className={`ml-auto text-[9px] px-1.5 py-0.5 border uppercase tracking-widest ${RISK_BADGE[r.risk]}`}>
                  {r.risk}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>{r.cargo}</span>
                <span className="text-cash">${(r.value/1_000_000).toFixed(1)}M</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
