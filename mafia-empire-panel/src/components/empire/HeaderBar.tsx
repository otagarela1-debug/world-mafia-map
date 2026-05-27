import { useEffect, useState } from "react";

const NEWS = [
  "ALERTA — Tiroteio em Vice City: 4 corpos, FBI mobilizado",
  "Carregamento de Bogotá ➜ Miami: 12.4M USD confirmados",
  "Don Corleone aprova nova rota Palermo ➜ Liberty City",
  "Bratva Volkov fecha trégua com Triade de Hong Kong",
  "Calor 88% em Vice City — recomenda-se silêncio até sexta",
  "Sheikh Khalil deposita 22M USD em conta offshore Cayman",
  "Operação federal em Lagos — diamantes apreendidos",
  "El Cuervo: 'A guerra com cartéis do norte continua'",
];

export function HeaderBar() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <header className="border-b border-border bg-noir">
      <div className="px-6 py-4 flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blood-gradient flex items-center justify-center shadow-blood">
            <span className="display text-xl text-accent-foreground">FX</span>
          </div>
          <div>
            <div className="display text-xl leading-none">La Famiglia <span className="text-blood">·</span> Global</div>
            <div className="text-[10px] font-mono tracking-widest text-muted-foreground">PAINEL OPERACIONAL · ACESSO RESTRITO</div>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-6 text-[11px] font-mono">
          <div className="hidden md:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blood pulse-dot" />
            <span className="text-muted-foreground">LINK SEGURO</span>
          </div>
          <div className="text-muted-foreground">
            <span className="text-foreground">{time.toLocaleTimeString("pt-BR")}</span>
            <span className="mx-2">·</span>
            <span>{time.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-muted border border-border">
            <span className="w-6 h-6 rounded-full bg-gold-gradient flex items-center justify-center text-[10px] display text-primary-foreground">DS</span>
            <div className="leading-tight">
              <div className="text-xs">Don Salvatore</div>
              <div className="text-[9px] text-muted-foreground uppercase tracking-widest">Chefão · Nível 87</div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-[var(--blood)]/10 overflow-hidden">
        <div className="ticker py-1.5 text-[11px] font-mono tracking-wider flex gap-12">
          {[...NEWS, ...NEWS].map((n, i) => (
            <span key={i} className="flex items-center gap-3">
              <span className="text-blood">●</span>
              <span>{n}</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
