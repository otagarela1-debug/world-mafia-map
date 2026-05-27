import { ECON, TERRITORIES, ROUTES } from "@/lib/empire-data";

function fmt(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n}`;
}

export function StatCards() {
  const dominated = TERRITORIES.filter(t => t.status === "dominado").length;
  const wars = TERRITORIES.filter(t => t.status === "guerra").length;
  const stats = [
    { label: "Receita Semanal", value: fmt(ECON.weeklyRevenue), accent: "gold", sub: "+12.4% vs. semana passada" },
    { label: "Lavado", value: fmt(ECON.laundered), accent: "cash", sub: `${Math.round(ECON.laundered/ECON.weeklyRevenue*100)}% do bruto` },
    { label: "Suborno (políticos)", value: fmt(ECON.bribes), accent: "muted", sub: "32 alvos ativos" },
    { label: "Soldados", value: ECON.soldiers.toLocaleString("pt-BR"), accent: "muted", sub: `${ECON.capos} capos · ${ECON.bodies} caixões` },
    { label: "Territórios Dominados", value: `${dominated}/${TERRITORIES.length}`, accent: "gold", sub: `${wars} em guerra aberta` },
    { label: "Rotas Ativas", value: String(ROUTES.length), accent: "blood", sub: `${ROUTES.filter(r=>r.risk==="crítico"||r.risk==="alto").length} de alto risco` },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {stats.map(s => (
        <div key={s.label} className="panel p-4 relative">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{s.label}</div>
          <div
            className={`display text-2xl mt-2 ${
              s.accent === "gold" ? "text-gold" : s.accent === "cash" ? "text-cash" : s.accent === "blood" ? "text-blood" : "text-foreground"
            }`}
          >
            {s.value}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground mt-1">{s.sub}</div>
          <div className={`absolute top-0 left-0 h-0.5 w-12 ${
            s.accent === "gold" ? "bg-[var(--gold)]" : s.accent === "cash" ? "bg-[var(--emerald-cash)]" : s.accent === "blood" ? "bg-[var(--blood)]" : "bg-border"
          }`} />
        </div>
      ))}
    </div>
  );
}
