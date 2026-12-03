import { Factory, Gauge, Thermometer } from "lucide-react";

import { formatarDataHora, formatarMoeda, formatarNumero } from "@/lib/formatos";
import type { CartaoMaquina as DadosCartao, StatusMaquina } from "@/lib/maquinas";

type PropriedadesCartao = {
  cartao: DadosCartao;
  selecionado: boolean;
  mostrarResultado: boolean;
  resultado: number;
  aoSelecionar: (nomeMaquina: string) => void;
};

const ROTULO_STATUS: Record<StatusMaquina, string> = {
  operando: "Operando",
  atencao: "Atenção",
  critico: "Crítico",
  sem_leitura: "Sem leitura",
};

const CLASSE_BADGE_STATUS: Record<StatusMaquina, string> = {
  operando: "bg-success",
  atencao: "bg-warning text-dark",
  critico: "bg-danger",
  sem_leitura: "bg-secondary",
};

function formatarMedida(valor: number | null, casas: number): string {
  if (valor === null) {
    return "—";
  }
  return formatarNumero(valor, casas);
}

export function CartaoMaquina({
  cartao,
  selecionado,
  mostrarResultado,
  resultado,
  aoSelecionar,
}: PropriedadesCartao) {
  let classeCartao = `card cartao-maquina h-100 status-${cartao.status}`;
  if (selecionado) {
    classeCartao = `${classeCartao} cartao-selecionado`;
  }

  let classeResultado = "fw-semibold text-success";
  if (resultado < 0) {
    classeResultado = "fw-semibold text-danger";
  }

  return (
    <div
      className={classeCartao}
      role="button"
      tabIndex={0}
      aria-pressed={selecionado}
      onClick={() => aoSelecionar(cartao.nomeMaquina)}
      onKeyDown={(evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          aoSelecionar(cartao.nomeMaquina);
        }
      }}
    >
      <div className="card-body d-flex flex-column gap-2">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div className="d-flex align-items-center gap-2">
            <Factory size={26} aria-hidden="true" />
            <div>
              <h3 className="h4 mb-0">{cartao.nomeMaquina}</h3>
              {cartao.setor !== null && <small className="text-secondary">{cartao.setor}</small>}
            </div>
          </div>
          <span className={`badge fs-6 ${CLASSE_BADGE_STATUS[cartao.status]}`}>
            {ROTULO_STATUS[cartao.status]}
          </span>
        </div>

        <div className="row g-2 text-center">
          <div className="col-6">
            <div className="medida">
              <Thermometer size={18} aria-hidden="true" />
              <p className="medida-valor mb-0">{formatarMedida(cartao.temperaturaCilindro, 1)} °C</p>
              <p className="rotulo mb-0">Cilindro</p>
            </div>
          </div>
          <div className="col-6">
            <div className="medida">
              <Thermometer size={18} aria-hidden="true" />
              <p className="medida-valor mb-0">{formatarMedida(cartao.temperaturaMolde, 1)} °C</p>
              <p className="rotulo mb-0">Molde</p>
            </div>
          </div>
          <div className="col-12">
            <div className="medida">
              <Gauge size={18} aria-hidden="true" />
              <p className="medida-valor mb-0">{formatarMedida(cartao.pressao, 1)} bar</p>
              <p className="rotulo mb-0">Pressão de injeção</p>
            </div>
          </div>
        </div>

        <div className="mt-auto cartao-rodape">
          <div className="d-flex justify-content-between">
            <span className="text-secondary">Qualidade</span>
            <span className="fw-semibold">
              {cartao.qualidadePct === null ? "—" : `${formatarNumero(cartao.qualidadePct, 1)}%`}
            </span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-secondary">Alertas críticos</span>
            <span className={cartao.alertasCriticos > 0 ? "fw-bold text-danger" : "fw-semibold"}>
              {formatarNumero(cartao.alertasCriticos, 0)}
            </span>
          </div>
          {mostrarResultado && (
            <div className="d-flex justify-content-between">
              <span className="text-secondary">Resultado estimado</span>
              <span className={classeResultado}>{formatarMoeda(resultado)}</span>
            </div>
          )}
          <p className="text-secondary mb-0 mt-2" style={{ fontSize: "0.85rem" }}>
            {cartao.ultimaLeitura === null
              ? "Sem leituras no período"
              : `Última leitura ${formatarDataHora(cartao.ultimaLeitura)}`}
          </p>
        </div>
      </div>
    </div>
  );
}
