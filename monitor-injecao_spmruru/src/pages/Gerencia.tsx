import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { Carregando, EstadoVazio, ErroCarregamento } from "@/components/Estados";
import {
  GraficoEnergiaPorMaquina,
  GraficoReprovacaoPorMaquina,
  GraficoResultadoPorMaquina,
} from "@/components/GraficosPainel";
import { usarDadosMonitor } from "@/hooks/usarDadosMonitor";
import { filtrarUltimosDias, resumirPorMaquina } from "@/lib/dados";
import { resumirFinanceiroPorMaquina } from "@/lib/financeiro";
import { formatarMoeda, formatarNumero } from "@/lib/formatos";

const OPCOES_DIAS = [
  { valor: 0, rotulo: "Todo o período" },
  { valor: 7, rotulo: "Últimos 7 dias" },
  { valor: 30, rotulo: "Últimos 30 dias" },
  { valor: 60, rotulo: "Últimos 60 dias" },
];

export default function Gerencia() {
  const [parametros, definirParametros] = useSearchParams();
  const { registros, carregando, erro, recarregar } = usarDadosMonitor();

  const diasBruto = Number(parametros.get("dias"));
  let dias = 0;
  if (diasBruto === 7 || diasBruto === 30 || diasBruto === 60) {
    dias = diasBruto;
  }

  const registrosDoPeriodo = useMemo(() => filtrarUltimosDias(registros, dias), [registros, dias]);
  const resumos = useMemo(() => resumirPorMaquina(registrosDoPeriodo), [registrosDoPeriodo]);
  const financeiros = useMemo(
    () => resumirFinanceiroPorMaquina(registrosDoPeriodo),
    [registrosDoPeriodo],
  );

  function mudarDias(novoValor: number) {
    const novos = new URLSearchParams(parametros);
    if (novoValor === 0) {
      novos.delete("dias");
    } else {
      novos.set("dias", String(novoValor));
    }
    definirParametros(novos, { replace: true });
  }

  function resultadoDaMaquina(nomeMaquina: string): number {
    for (const financeiro of financeiros) {
      if (financeiro.nomeMaquina === nomeMaquina) {
        return financeiro.resultado;
      }
    }
    return 0;
  }

  if (carregando) {
    return <Carregando />;
  }

  if (erro !== null) {
    return <ErroCarregamento mensagem={erro} aoTentarNovamente={recarregar} />;
  }

  return (
    <div>
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-3">
        <h1 className="h4 mb-0">Gerência · comparativo de máquinas</h1>
        <div style={{ minWidth: "14rem" }}>
          <label htmlFor="filtroDias" className="form-label rotulo">
            Período
          </label>
          <select
            id="filtroDias"
            className="form-select form-select-sm"
            value={dias}
            onChange={(evento) => mudarDias(Number(evento.target.value))}
          >
            {OPCOES_DIAS.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </div>
      </div>

      {resumos.length === 0 && (
        <EstadoVazio titulo="Sem dados" texto="Nenhum registro encontrado no período." />
      )}

      {resumos.length > 0 && (
        <div className="row g-3">
          <div className="col-12">
            <div className="card">
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Máquina</th>
                      <th>Registros</th>
                      <th>Temp. cilindro</th>
                      <th>Energia (kWh)</th>
                      <th>Matéria-prima (kg)</th>
                      <th>Desperdício</th>
                      <th>Reprovadas</th>
                      <th>Reprovação</th>
                      <th>Resultado estimado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resumos.map((resumo) => {
                      const resultado = resultadoDaMaquina(resumo.nomeMaquina);
                      let classeResultado = "fw-semibold text-success";
                      if (resultado < 0) {
                        classeResultado = "fw-semibold text-danger";
                      }
                      return (
                        <tr key={resumo.nomeMaquina}>
                          <td className="fw-semibold">{resumo.nomeMaquina}</td>
                          <td>{formatarNumero(resumo.total, 0)}</td>
                          <td>{formatarNumero(resumo.temperaturaCilindroMedia, 1)} °C</td>
                          <td>{formatarNumero(resumo.energiaTotal, 1)}</td>
                          <td>{formatarNumero(resumo.materiaPrimaTotal, 1)}</td>
                          <td>{formatarNumero(resumo.desperdicioMedio, 1)}%</td>
                          <td>{formatarNumero(resumo.reprovadas, 0)}</td>
                          <td>
                            <span
                              className={
                                resumo.taxaReprovacao >= 10 ? "badge bg-danger" : "badge bg-success"
                              }
                            >
                              {formatarNumero(resumo.taxaReprovacao, 1)}%
                            </span>
                          </td>
                          <td className={classeResultado}>{formatarMoeda(resultado)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <GraficoEnergiaPorMaquina resumos={resumos} />
          </div>
          <div className="col-12 col-lg-4">
            <GraficoReprovacaoPorMaquina resumos={resumos} />
          </div>
          <div className="col-12 col-lg-4">
            <GraficoResultadoPorMaquina resumos={financeiros} />
          </div>
        </div>
      )}
    </div>
  );
}
