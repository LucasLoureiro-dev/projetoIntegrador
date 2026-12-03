import { Siren, TriangleAlert } from "lucide-react";

type PropriedadesBanner = {
  criticos: number;
  atencao: number;
  maquinasCriticas: string[];
  aoVerCriticos: () => void;
};

export function BannerAlertas({ criticos, atencao, maquinasCriticas, aoVerCriticos }: PropriedadesBanner) {
  if (criticos > 0) {
    return (
      <div className="banner-critico d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3" role="alert">
        <div className="d-flex align-items-center gap-3">
          <Siren size={32} aria-hidden="true" className="icone-pulsar" />
          <div>
            <p className="h5 mb-0">
              {criticos} {criticos === 1 ? "alerta crítico" : "alertas críticos"} no período
            </p>
            <p className="mb-0 small">
              Máquinas que exigem ação: {maquinasCriticas.join(", ")}
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-light fw-semibold" onClick={aoVerCriticos}>
          Ver alertas críticos
        </button>
      </div>
    );
  }

  if (atencao > 0) {
    return (
      <div className="alert alert-warning d-flex align-items-center gap-2 mb-3" role="alert">
        <TriangleAlert size={20} aria-hidden="true" />
        <span>
          {atencao} {atencao === 1 ? "alerta de atenção" : "alertas de atenção"} no período, nenhum crítico.
        </span>
      </div>
    );
  }

  return (
    <div className="alert alert-success mb-3" role="status">
      Nenhum alerta no período selecionado.
    </div>
  );
}
