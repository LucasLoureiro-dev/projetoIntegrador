import { Info, Siren, TriangleAlert } from "lucide-react";

import {
  CLASSE_BADGE,
  ROTULO_CRITICIDADE,
  type Alerta,
  type Criticidade,
} from "@/lib/alertas";
import { formatarDataHora } from "@/lib/formatos";

import { EstadoVazio } from "./Estados";

const LIMITE_EXIBIDO = 100;

type PropriedadesHistorico = {
  alertas: Alerta[];
  contagens: Record<Criticidade, number>;
  criticidade: Criticidade | "";
  aoMudarCriticidade: (valor: Criticidade | "") => void;
};

const OPCOES_FILTRO: { valor: Criticidade | ""; rotulo: string }[] = [
  { valor: "", rotulo: "Todos" },
  { valor: "critico", rotulo: "Crítico" },
  { valor: "atencao", rotulo: "Atenção" },
  { valor: "informativo", rotulo: "Informativo" },
];

function IconeCriticidade({ criticidade }: { criticidade: Criticidade }) {
  if (criticidade === "critico") {
    return <Siren size={16} aria-hidden="true" />;
  }
  if (criticidade === "atencao") {
    return <TriangleAlert size={16} aria-hidden="true" />;
  }
  return <Info size={16} aria-hidden="true" />;
}

export function HistoricoAlertas({
  alertas,
  contagens,
  criticidade,
  aoMudarCriticidade,
}: PropriedadesHistorico) {
  const exibidos = alertas.slice(0, LIMITE_EXIBIDO);

  let classeCabecalho = "card-header d-flex align-items-center justify-content-between";
  if (contagens.critico > 0) {
    classeCabecalho = `${classeCabecalho} text-bg-danger`;
  }

  return (
    <div className="card h-100 historico-alertas">
      <div className={classeCabecalho}>
        <h2 className="h6 mb-0">Histórico de Alertas</h2>
        <div className="d-flex gap-1">
          <span className="badge rounded-pill bg-light text-danger">{contagens.critico}</span>
          <span className="badge rounded-pill bg-warning text-dark">{contagens.atencao}</span>
          <span className="badge rounded-pill bg-info text-dark">{contagens.informativo}</span>
        </div>
      </div>

      <div className="card-body border-bottom py-2">
        <div className="btn-group btn-group-sm flex-wrap" role="group" aria-label="Filtrar por criticidade">
          {OPCOES_FILTRO.map((opcao) => (
            <button
              key={opcao.valor}
              type="button"
              className={
                criticidade === opcao.valor ? "btn btn-primary" : "btn btn-outline-secondary"
              }
              onClick={() => aoMudarCriticidade(opcao.valor)}
            >
              {opcao.rotulo}
            </button>
          ))}
        </div>
      </div>

      {exibidos.length === 0 ? (
        <EstadoVazio titulo="Nenhum alerta" texto="Nada encontrado para os filtros atuais." />
      ) : (
        <ul className="list-group list-group-flush lista-alertas">
          {exibidos.map((alerta) => (
            <li
              key={alerta.id}
              className={`list-group-item item-alerta item-${alerta.criticidade}`}
            >
              <div className="d-flex justify-content-between align-items-center gap-2">
                <span
                  className={`badge d-inline-flex align-items-center gap-1 ${CLASSE_BADGE[alerta.criticidade]}`}
                >
                  <IconeCriticidade criticidade={alerta.criticidade} />
                  {ROTULO_CRITICIDADE[alerta.criticidade]}
                </span>
                <small className="text-secondary text-nowrap">
                  {formatarDataHora(alerta.dataHora)}
                </small>
              </div>
              <p className="mb-0 mt-2 fw-semibold">{alerta.descricao}</p>
              <small className="text-secondary">{alerta.nomeMaquina}</small>
            </li>
          ))}
        </ul>
      )}

      {alertas.length > LIMITE_EXIBIDO && (
        <div className="card-footer small text-secondary">
          Mostrando {LIMITE_EXIBIDO} de {alertas.length} alertas. Use os filtros para refinar.
        </div>
      )}
    </div>
  );
}
