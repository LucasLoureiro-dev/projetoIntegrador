import {
  Activity,
  Ban,
  Boxes,
  Coins,
  Gauge,
  Layers,
  Package,
  Percent,
  Scale,
  Thermometer,
  TrendingDown,
  TrendingUp,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";

import { BannerAlertas } from "@/components/BannerAlertas";
import { BarrasRanking, type ItemRanking } from "@/components/BarrasRanking";
import { CartaoMaquina } from "@/components/CartaoMaquina";
import { Carregando, EstadoVazio, ErroCarregamento } from "@/components/Estados";
import {
  GraficoDesperdicio,
  GraficoEnergiaPorMaquina,
  GraficoLucroPrejuizo,
  GraficoMateriaPrima,
  GraficoPressao,
  GraficoProducaoTempo,
  GraficoQualidade,
  GraficoReceitaCusto,
  GraficoReprovacaoPorMaquina,
  GraficoResultadoPorMaquina,
  GraficoTemperaturas,
} from "@/components/GraficosPainel";
import { HistoricoAlertas } from "@/components/HistoricoAlertas";
import { KpiCard } from "@/components/KpiCard";
import { PainelExecutivo } from "@/components/PainelExecutivo";
import { usarAutenticacao } from "@/contexts/Autenticacao";
import { usarDadosMonitor } from "@/hooks/usarDadosMonitor";
import { usarFiltrosPainel } from "@/hooks/usarFiltrosPainel";
import { gerarAlertas, LIMITES, type Alerta, type Criticidade } from "@/lib/alertas";
import {
  agruparPorDia,
  calcularIndicadores,
  calcularPeriodoRecente,
  filtrarRegistros,
  listarTurnos,
  resumirPorMaquina,
  type RegistroMonitor,
} from "@/lib/dados";
import {
  agruparFinanceiroPorDia,
  resumirFinanceiroPorMaquina,
  somarResultados,
} from "@/lib/financeiro";
import { formatarMoeda, formatarNumero } from "@/lib/formatos";
import { montarCartoes } from "@/lib/maquinas";

type DadosKpi = {
  titulo: string;
  valor: string;
  detalhe: string;
  destaque: boolean;
  somenteGerente: boolean;
  Icone: LucideIcon;
};

export default function Painel() {
  const { sessao } = usarAutenticacao();
  const { registros, maquinas, carregando, erro, recarregar } = usarDadosMonitor();
  const { filtros, atualizar, limparFiltros, avisoRestrito } = usarFiltrosPainel();
  const [linkCopiado, setLinkCopiado] = useState(false);

  const { maquina, turno, de, ate, criticidade, aba } = filtros;

  const ehGerente = sessao !== null && sessao.perfil === "gerente";

  let abaAtiva = aba;
  if (aba === "financeiro" && !ehGerente) {
    abaAtiva = "visao";
  }

  const periodos = useMemo(
    () => ({
      dia: calcularPeriodoRecente(registros, 1),
      semana: calcularPeriodoRecente(registros, 7),
      mes: calcularPeriodoRecente(registros, 30),
    }),
    [registros],
  );

  const registrosBase = useMemo(
    () => filtrarRegistros(registros, { maquina: "", turno, de, ate }),
    [registros, turno, de, ate],
  );

  const alertasBase = useMemo(() => gerarAlertas(registrosBase), [registrosBase]);

  const registrosFiltrados = useMemo(() => {
    if (maquina === "") {
      return registrosBase;
    }
    const resultado: RegistroMonitor[] = [];
    for (const registro of registrosBase) {
      if (registro.nomeMaquina === maquina) {
        resultado.push(registro);
      }
    }
    return resultado;
  }, [registrosBase, maquina]);

  const alertasTodos = useMemo(() => {
    if (maquina === "") {
      return alertasBase;
    }
    const resultado: Alerta[] = [];
    for (const alerta of alertasBase) {
      if (alerta.nomeMaquina === maquina) {
        resultado.push(alerta);
      }
    }
    return resultado;
  }, [alertasBase, maquina]);

  const indicadores = useMemo(() => calcularIndicadores(registrosFiltrados), [registrosFiltrados]);
  const pontosPorDia = useMemo(() => agruparPorDia(registrosFiltrados), [registrosFiltrados]);
  const resumosPorMaquina = useMemo(
    () => resumirPorMaquina(registrosFiltrados),
    [registrosFiltrados],
  );
  const financeiroTotal = useMemo(() => somarResultados(registrosFiltrados), [registrosFiltrados]);
  const financeiroPorDia = useMemo(
    () => agruparFinanceiroPorDia(registrosFiltrados),
    [registrosFiltrados],
  );
  const financeiroPorMaquina = useMemo(
    () => resumirFinanceiroPorMaquina(registrosFiltrados),
    [registrosFiltrados],
  );
  const financeiroDasMaquinas = useMemo(
    () => resumirFinanceiroPorMaquina(registrosBase),
    [registrosBase],
  );
  const cartoes = useMemo(
    () => montarCartoes(maquinas, registrosBase, alertasBase),
    [maquinas, registrosBase, alertasBase],
  );

  const contagens = useMemo(() => {
    const resultado: Record<Criticidade, number> = { critico: 0, atencao: 0, informativo: 0 };
    for (const alerta of alertasTodos) {
      resultado[alerta.criticidade] += 1;
    }
    return resultado;
  }, [alertasTodos]);

  const resumoBanner = useMemo(() => {
    let criticos = 0;
    let atencao = 0;
    const nomes = new Set<string>();
    for (const alerta of alertasBase) {
      if (alerta.criticidade === "critico") {
        criticos += 1;
        nomes.add(alerta.nomeMaquina);
      }
      if (alerta.criticidade === "atencao") {
        atencao += 1;
      }
    }
    return { criticos, atencao, maquinasCriticas: Array.from(nomes).sort() };
  }, [alertasBase]);

  const turnosDisponiveis = useMemo(() => listarTurnos(registros), [registros]);

  function selecionarDia(dia: string) {
    atualizar({ de: dia, ate: dia });
  }

  function selecionarMaquina(nomeMaquina: string) {
    if (maquina === nomeMaquina) {
      atualizar({ maquina: "" });
    } else {
      atualizar({ maquina: nomeMaquina });
    }
  }

  function verAlertasCriticos() {
    atualizar({ maquina: "", criticidade: "critico", aba: "visao" });
  }

  function resultadoDaMaquina(nomeMaquina: string): number {
    for (const financeiro of financeiroDasMaquinas) {
      if (financeiro.nomeMaquina === nomeMaquina) {
        return financeiro.resultado;
      }
    }
    return 0;
  }

  function copiarComFallback(texto: string): boolean {
    // Usado quando navigator.clipboard não está disponível (ex.: acesso por IP em http).
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    let copiou = false;
    try {
      copiou = document.execCommand("copy");
    } catch {
      copiou = false;
    }
    document.body.removeChild(campo);
    return copiou;
  }

  async function copiarLink() {
    const endereco = window.location.href;
    let copiou = false;
    try {
      await navigator.clipboard.writeText(endereco);
      copiou = true;
    } catch {
      copiou = copiarComFallback(endereco);
    }
    setLinkCopiado(copiou);
    if (copiou) {
      window.setTimeout(() => setLinkCopiado(false), 2000);
    }
  }

  if (carregando) {
    return <Carregando />;
  }

  if (erro !== null) {
    return <ErroCarregamento mensagem={erro} aoTentarNovamente={recarregar} />;
  }

  let alertasVisiveis: Alerta[] = alertasTodos;
  if (criticidade !== "") {
    alertasVisiveis = [];
    for (const alerta of alertasTodos) {
      if (alerta.criticidade === criticidade) {
        alertasVisiveis.push(alerta);
      }
    }
  }

  const presets = [
    { rotulo: "Dia", de: periodos.dia.de, ate: periodos.dia.ate },
    { rotulo: "Semana", de: periodos.semana.de, ate: periodos.semana.ate },
    { rotulo: "Mês", de: periodos.mes.de, ate: periodos.mes.ate },
    { rotulo: "Tudo", de: "", ate: "" },
  ];

  const itensRankingReprovacao: ItemRanking[] = [];
  for (const resumo of resumosPorMaquina) {
    let cor = "var(--chart-3)";
    if (resumo.taxaReprovacao >= 10) {
      cor = "var(--chart-4)";
    }
    itensRankingReprovacao.push({
      rotulo: resumo.nomeMaquina,
      valor: resumo.taxaReprovacao,
      texto: `${formatarNumero(resumo.taxaReprovacao, 1)}%`,
      cor: cor,
    });
  }
  itensRankingReprovacao.sort((a, b) => b.valor - a.valor);

  const itensRankingResultado: ItemRanking[] = [];
  for (const financeiro of financeiroPorMaquina) {
    let cor = "var(--chart-3)";
    if (financeiro.resultado < 0) {
      cor = "var(--chart-4)";
    }
    itensRankingResultado.push({
      rotulo: financeiro.nomeMaquina,
      valor: financeiro.resultado,
      texto: formatarMoeda(financeiro.resultado),
      cor: cor,
    });
  }
  itensRankingResultado.sort((a, b) => b.valor - a.valor);

  const kpis: DadosKpi[] = [
    {
      titulo: "Registros de produção",
      valor: formatarNumero(indicadores.total, 0),
      detalhe: "No período filtrado",
      destaque: false,
      somenteGerente: false,
      Icone: Layers,
    },
    {
      titulo: "Peças estimadas",
      valor: formatarNumero(financeiroTotal.pecasTotal, 0),
      detalhe: `${formatarNumero(financeiroTotal.pecasBoas, 0)} boas`,
      destaque: false,
      somenteGerente: false,
      Icone: Package,
    },
    {
      titulo: "Temp. cilindro",
      valor: `${formatarNumero(indicadores.temperaturaCilindroMedia, 1)} °C`,
      detalhe: `Atenção a partir de ${LIMITES.temperaturaCilindroAtencao} °C`,
      destaque: indicadores.temperaturaCilindroMedia >= LIMITES.temperaturaCilindroAtencao,
      somenteGerente: false,
      Icone: Thermometer,
    },
    {
      titulo: "Temp. molde",
      valor: `${formatarNumero(indicadores.temperaturaMoldeMedia, 1)} °C`,
      detalhe: `Atenção a partir de ${LIMITES.temperaturaMoldeAtencao} °C`,
      destaque: indicadores.temperaturaMoldeMedia >= LIMITES.temperaturaMoldeAtencao,
      somenteGerente: false,
      Icone: Thermometer,
    },
    {
      titulo: "Pressão média",
      valor: `${formatarNumero(indicadores.pressaoMedia, 1)} bar`,
      detalhe: `Atenção a partir de ${LIMITES.pressaoAtencao} bar`,
      destaque: indicadores.pressaoMedia >= LIMITES.pressaoAtencao,
      somenteGerente: false,
      Icone: Gauge,
    },
    {
      titulo: "Qualidade média",
      valor: `${formatarNumero(indicadores.qualidadeMedia, 1)}%`,
      detalhe: `${formatarNumero(indicadores.inspecoes, 0)} inspeções`,
      destaque: false,
      somenteGerente: false,
      Icone: Activity,
    },
    {
      titulo: "Desperdício médio",
      valor: `${formatarNumero(indicadores.desperdicioMedio, 1)}%`,
      detalhe: `Atenção a partir de ${LIMITES.desperdicioAtencao}%`,
      destaque: indicadores.desperdicioMedio >= LIMITES.desperdicioAtencao,
      somenteGerente: false,
      Icone: Percent,
    },
    {
      titulo: "Peças reprovadas",
      valor: formatarNumero(indicadores.reprovadas, 0),
      detalhe: `${formatarNumero(indicadores.taxaReprovacao, 1)}% das inspeções`,
      destaque: indicadores.reprovadas > 0,
      somenteGerente: false,
      Icone: Ban,
    },
    {
      titulo: "Energia consumida",
      valor: `${formatarNumero(indicadores.energiaTotal, 1)} kWh`,
      detalhe: "Total no período",
      destaque: false,
      somenteGerente: true,
      Icone: Zap,
    },
    {
      titulo: "Matéria-prima",
      valor: `${formatarNumero(indicadores.materiaPrimaTotal, 1)} kg`,
      detalhe: "Total no período",
      destaque: false,
      somenteGerente: true,
      Icone: Boxes,
    },
  ];

  const kpisVisiveis = kpis.filter((kpi) => !kpi.somenteGerente || ehGerente);

  let margem = 0;
  if (financeiroTotal.receita > 0) {
    margem = (financeiroTotal.resultado / financeiroTotal.receita) * 100;
  }

  const kpisFinanceiros: DadosKpi[] = [
    {
      titulo: "Receita estimada",
      valor: formatarMoeda(financeiroTotal.receita),
      detalhe: "Peças boas × preço de venda",
      destaque: false,
      somenteGerente: true,
      Icone: Wallet,
    },
    {
      titulo: "Custo estimado",
      valor: formatarMoeda(financeiroTotal.custo),
      detalhe: "Matéria-prima, energia e fixo",
      destaque: false,
      somenteGerente: true,
      Icone: Coins,
    },
    {
      titulo: "Lucro esperado",
      valor: formatarMoeda(financeiroTotal.lucro),
      detalhe: "Registros com resultado positivo",
      destaque: false,
      somenteGerente: true,
      Icone: TrendingUp,
    },
    {
      titulo: "Prejuízo esperado",
      valor: formatarMoeda(financeiroTotal.prejuizo),
      detalhe: "Registros com resultado negativo",
      destaque: financeiroTotal.prejuizo > 0,
      somenteGerente: true,
      Icone: TrendingDown,
    },
    {
      titulo: "Resultado líquido",
      valor: formatarMoeda(financeiroTotal.resultado),
      detalhe: `Margem de ${formatarNumero(margem, 1)}%`,
      destaque: financeiroTotal.resultado < 0,
      somenteGerente: true,
      Icone: Scale,
    },
  ];

  return (
    <div>
      {avisoRestrito && (
        <div className="alert alert-warning py-2 small" role="alert">
          Essa área é restrita a gerentes.
        </div>
      )}

      <div className="faixa-titulo">
        <h1 className="titulo-neon">Centro de controle · injetoras</h1>
        <div className="acao-direita">
          <button type="button" className="btn btn-outline-primary btn-sm" onClick={copiarLink}>
            {linkCopiado ? "Link copiado" : "Copiar link desta tela"}
          </button>
        </div>
      </div>

      <BannerAlertas
        criticos={resumoBanner.criticos}
        atencao={resumoBanner.atencao}
        maquinasCriticas={resumoBanner.maquinasCriticas}
        aoVerCriticos={verAlertasCriticos}
      />

      <div className="card mb-3">
        <div className="card-body">
          <div className="row g-2 align-items-end">
            <div className="col-12 col-md-auto">
              <p className="rotulo mb-1">Período</p>
              <div className="btn-group btn-group-sm" role="group" aria-label="Período rápido">
                {presets.map((preset) => (
                  <button
                    key={preset.rotulo}
                    type="button"
                    className={
                      de === preset.de && ate === preset.ate
                        ? "btn btn-primary"
                        : "btn btn-outline-secondary"
                    }
                    onClick={() => atualizar({ de: preset.de, ate: preset.ate })}
                  >
                    {preset.rotulo}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-6 col-md">
              <label htmlFor="filtroMaquina" className="form-label rotulo">
                Máquina
              </label>
              <select
                id="filtroMaquina"
                className="form-select form-select-sm"
                value={maquina}
                onChange={(evento) => atualizar({ maquina: evento.target.value })}
              >
                <option value="">Todas</option>
                {maquinas.map((item) => (
                  <option key={item.id_maquina} value={item.ds_maquina}>
                    {item.ds_maquina}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-md">
              <label htmlFor="filtroTurno" className="form-label rotulo">
                Turno
              </label>
              <select
                id="filtroTurno"
                className="form-select form-select-sm"
                value={turno}
                onChange={(evento) => atualizar({ turno: evento.target.value })}
              >
                <option value="">Todos</option>
                {turnosDisponiveis.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-md">
              <label htmlFor="filtroDe" className="form-label rotulo">
                De
              </label>
              <input
                id="filtroDe"
                type="date"
                className="form-control form-control-sm"
                value={de}
                onChange={(evento) => atualizar({ de: evento.target.value })}
              />
            </div>
            <div className="col-6 col-md">
              <label htmlFor="filtroAte" className="form-label rotulo">
                Até
              </label>
              <input
                id="filtroAte"
                type="date"
                className="form-control form-control-sm"
                value={ate}
                onChange={(evento) => atualizar({ ate: evento.target.value })}
              />
            </div>
            <div className="col-12 col-md-auto d-grid">
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={limparFiltros}>
                Limpar filtros
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-3">
        {kpisVisiveis.map((kpi) => (
          <div className="col-12 col-sm-6 col-xl-3" key={kpi.titulo}>
            <KpiCard
              titulo={kpi.titulo}
              valor={kpi.valor}
              detalhe={kpi.detalhe}
              destaque={kpi.destaque}
              Icone={kpi.Icone}
            />
          </div>
        ))}
      </div>

      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            type="button"
            className={abaAtiva === "visao" ? "nav-link active" : "nav-link"}
            onClick={() => atualizar({ aba: "visao" })}
          >
            Visão geral
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={abaAtiva === "graficos" ? "nav-link active" : "nav-link"}
            onClick={() => atualizar({ aba: "graficos" })}
          >
            Gráficos
          </button>
        </li>
        {ehGerente && (
          <li className="nav-item">
            <button
              type="button"
              className={abaAtiva === "financeiro" ? "nav-link active" : "nav-link"}
              onClick={() => atualizar({ aba: "financeiro" })}
            >
              Financeiro
            </button>
          </li>
        )}
      </ul>

      {registrosFiltrados.length === 0 && (
        <EstadoVazio
          titulo="Sem registros"
          texto="Nenhum registro de produção encontrado para os filtros atuais."
        />
      )}

      {registrosFiltrados.length > 0 && abaAtiva === "visao" && (
        <div>
          {ehGerente && (
            <div className="row g-3 mb-3">
              <div className="col-12 col-xl-4">
                <PainelExecutivo
                  resultado={financeiroTotal.resultado}
                  receita={financeiroTotal.receita}
                  custo={financeiroTotal.custo}
                  lucro={financeiroTotal.lucro}
                  prejuizo={financeiroTotal.prejuizo}
                  margem={margem}
                />
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <GraficoQualidade indicadores={indicadores} />
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <BarrasRanking titulo="Resultado estimado por máquina" itens={itensRankingResultado} />
              </div>
            </div>
          )}

          <div className="row g-3 mb-3">
            <div className="col-12 col-xl-8">
              <h2 className="rotulo mb-2">Máquinas · clique em um cartão para filtrar</h2>
              <div className="row g-3">
                {cartoes.map((cartao) => (
                  <div className="col-12 col-md-6" key={cartao.idMaquina}>
                    <CartaoMaquina
                      cartao={cartao}
                      selecionado={maquina === cartao.nomeMaquina}
                      mostrarResultado={ehGerente}
                      resultado={resultadoDaMaquina(cartao.nomeMaquina)}
                      aoSelecionar={selecionarMaquina}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-xl-4">
              <h2 className="rotulo mb-2">Alertas</h2>
              <HistoricoAlertas
                alertas={alertasVisiveis}
                contagens={contagens}
                criticidade={criticidade}
                aoMudarCriticidade={(valor) => atualizar({ criticidade: valor })}
              />
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-xl-6">
              <GraficoTemperaturas pontos={pontosPorDia} aoSelecionarDia={selecionarDia} />
            </div>
            <div className="col-12 col-xl-6">
              <GraficoProducaoTempo pontos={financeiroPorDia} aoSelecionarDia={selecionarDia} />
            </div>
            <div className="col-12 col-xl-6">
              <GraficoPressao pontos={pontosPorDia} aoSelecionarDia={selecionarDia} />
            </div>
            <div className="col-12 col-xl-6">
              <BarrasRanking titulo="Taxa de reprovação por máquina" itens={itensRankingReprovacao} />
            </div>
          </div>
        </div>
      )}

      {registrosFiltrados.length > 0 && abaAtiva === "graficos" && (
        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <GraficoProducaoTempo pontos={financeiroPorDia} aoSelecionarDia={selecionarDia} />
          </div>
          <div className="col-12 col-lg-6">
            <GraficoTemperaturas pontos={pontosPorDia} aoSelecionarDia={selecionarDia} />
          </div>
          <div className="col-12 col-lg-6">
            <GraficoPressao pontos={pontosPorDia} aoSelecionarDia={selecionarDia} />
          </div>
          <div className="col-12 col-lg-6">
            <GraficoDesperdicio pontos={pontosPorDia} aoSelecionarDia={selecionarDia} />
          </div>
          <div className="col-12 col-lg-6">
            <GraficoQualidade indicadores={indicadores} />
          </div>
          <div className="col-12 col-lg-6">
            <GraficoReprovacaoPorMaquina resumos={resumosPorMaquina} />
          </div>
          {ehGerente && (
            <>
              <div className="col-12 col-lg-6">
                <GraficoMateriaPrima pontos={pontosPorDia} aoSelecionarDia={selecionarDia} />
              </div>
              <div className="col-12 col-lg-6">
                <GraficoEnergiaPorMaquina resumos={resumosPorMaquina} />
              </div>
            </>
          )}
        </div>
      )}

      {registrosFiltrados.length > 0 && abaAtiva === "financeiro" && ehGerente && (
        <div>
          <div className="row g-3 mb-3">
            {kpisFinanceiros.map((kpi) => (
              <div className="col-6 col-xl" key={kpi.titulo}>
                <KpiCard
                  titulo={kpi.titulo}
                  valor={kpi.valor}
                  detalhe={kpi.detalhe}
                  destaque={kpi.destaque}
                  Icone={kpi.Icone}
                />
              </div>
            ))}
          </div>
          <div className="row g-3">
            <div className="col-12 col-xl-6">
              <GraficoLucroPrejuizo pontos={financeiroPorDia} aoSelecionarDia={selecionarDia} />
            </div>
            <div className="col-12 col-xl-6">
              <GraficoReceitaCusto pontos={financeiroPorDia} aoSelecionarDia={selecionarDia} />
            </div>
            <div className="col-12">
              <GraficoResultadoPorMaquina resumos={financeiroPorMaquina} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
