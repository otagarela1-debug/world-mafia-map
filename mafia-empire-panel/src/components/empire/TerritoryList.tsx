import { TERRITORIES, type Territory } from "@/lib/empire-data";

const STATUS_STYLE: Record<Territory["status"], string> = {
  dominado: "text-gold border-[var(--gold)]/40 bg-[var(--gold)]/5",
  guerra: "text-blood border-[var(--blood)]/50 bg-[var(--blood)]/10",
  infiltrado: "text-cash border-[var(--emerald-cash)]/40 bg-[var(--emerald-cash)]/5",
  neutro: "text-muted-foreground border-border bg-muted/30",
};

export function TerritoryList({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div className="panel flex flex-col h-full">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <span className="text-blood">▣</span>
          <h3 className="text-sm">Territórios</h3>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground tracking-widest">
          {TERRITORIES.length} CIDADES
        </span>
      </div>
      <div className="overflow-y-auto flex-1 divide-y divide-border">
        {TERRITORIES.map(t => {
          const isSel = selected === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onSelect(isSel ? null : t.id)}
              className={`w-full text-left px-4 py-3 hover:bg-muted/40 transition-colors ${
                isSel ? "bg-[var(--blood)]/10 border-l-2 border-l-[var(--blood)]" : "border-l-2 border-l-transparent"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="display text-sm leading-tight truncate">{t.name}</div>
                  <div className="text-[10px] font-mono text-muted-foreground tracking-wider uppercase">
                    {t.country} · {t.business}
                  </div>
                </div>
                <span className={`shrink-0 text-[9px] font-mono px-1.5 py-0.5 border tracking-widest uppercase ${STATUS_STYLE[t.status]}`}>
                  {t.status}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1 flex-1 bg-muted overflow-hidden rounded-sm">
                  <div
                    className="h-full"
                    style={{
                      width: `${t.influence}%`,
                      background: t.status === "guerra" ? "var(--blood)" : t.status === "dominado" ? "var(--gold)" : "var(--emerald-cash)",
                    }}
                  />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">{t.influence}%</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
