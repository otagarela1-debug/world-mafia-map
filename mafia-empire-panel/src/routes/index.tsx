import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HeaderBar } from "@/components/empire/HeaderBar";
import { WorldMap } from "@/components/empire/WorldMap";
import { TerritoryList } from "@/components/empire/TerritoryList";
import { TerritoryDetail } from "@/components/empire/TerritoryDetail";
import { RoutesPanel } from "@/components/empire/RoutesPanel";
import { StatCards } from "@/components/empire/StatCards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Famiglia · Painel Global da Máfia" },
      { name: "description", content: "Painel operacional global estilo GTA Online: mapa mundi interativo, territórios dominados, influência, rotas e economia." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [selected, setSelected] = useState<string | null>("rio");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <HeaderBar />

      <main className="p-4 lg:p-6 space-y-4 flex-1">
        <StatCards />

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-3 h-[640px]">
            <TerritoryList selected={selected} onSelect={setSelected} />
          </div>

          <div className="col-span-12 lg:col-span-6 h-[640px] panel overflow-hidden">
            <div className="panel-header">
              <div className="flex items-center gap-2">
                <span className="text-blood">⌖</span>
                <h3 className="text-sm">Mapa Global · Influência</h3>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground tracking-widest">
                <span>ZOOM: SCROLL</span>
                <span>·</span>
                <span>ARRASTAR: PAN</span>
              </div>
            </div>
            <div className="h-[calc(100%-49px)]">
              <WorldMap selected={selected} onSelect={setSelected} />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3 h-[640px]">
            <TerritoryDetail id={selected} />
          </div>
        </div>

        <RoutesPanel />

        <footer className="text-[10px] font-mono text-muted-foreground tracking-widest flex items-center justify-between pt-2 border-t border-border">
          <span>© LA FAMIGLIA INTERNATIONAL · TODOS OS DIREITOS RESERVADOS</span>
          <span>QUEIME APÓS LER</span>
        </footer>
      </main>
    </div>
  );
}
