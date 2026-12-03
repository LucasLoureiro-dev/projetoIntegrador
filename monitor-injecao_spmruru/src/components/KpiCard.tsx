import type { LucideIcon } from "lucide-react";

type PropriedadesKpi = {
  titulo: string;
  valor: string;
  detalhe: string;
  destaque: boolean;
  Icone: LucideIcon;
};

export function KpiCard({ titulo, valor, detalhe, destaque, Icone }: PropriedadesKpi) {
  let classeIcone = "kpi-icone";
  let classeValor = "kpi-valor mb-0";
  if (destaque) {
    classeIcone = "kpi-icone kpi-icone-alerta";
    classeValor = "kpi-valor mb-0 texto-alerta";
  }

  return (
    <div className="card h-100 kpi-neon">
      <div className={classeIcone}>
        <Icone size={22} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="rotulo mb-0">{titulo}</p>
        <p className={classeValor}>{valor}</p>
        <p className="small text-secondary mb-0 text-truncate">{detalhe}</p>
      </div>
    </div>
  );
}
