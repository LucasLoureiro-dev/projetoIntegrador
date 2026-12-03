import type { InspecaoApi, MaquinaApi, PecaApi, ProducaoApi } from "@/services/monitor";

export type RegistroMonitor = {
  idProducao: number;
  dataHora: string;
  dia: string;
  turno: string;
  pressaoInjecao: number;
  temperaturaCilindro: number;
  temperaturaMolde: number;
  consumoEnergia: number;
  materiaPrima: number;
  idMaquina: number;
  nomeMaquina: string;
  idRegistro: number;
  nomePeca: string;
  statusQualidade: string | null;
  qualidadePct: number | null;
  desperdicioPct: number | null;
  pesoPecaG: number | null;
};

export type FiltrosDados = {
  maquina: string;
  turno: string;
  de: string;
  ate: string;
};

export type Indicadores = {
  total: number;
  temperaturaCilindroMedia: number;
  temperaturaMoldeMedia: number;
  pressaoMedia: number;
  energiaTotal: number;
  materiaPrimaTotal: number;
  desperdicioMedio: number;
  qualidadeMedia: number;
  inspecoes: number;
  aprovadas: number;
  reprovadas: number;
  taxaReprovacao: number;
};

export type PontoDia = {
  dia: string;
  temperaturaCilindro: number;
  temperaturaMolde: number;
  pressao: number;
  energia: number;
  materiaPrima: number;
  desperdicio: number;
  qualidade: number;
  aprovadas: number;
  reprovadas: number;
};

export type ResumoMaquina = Indicadores & {
  nomeMaquina: string;
};

function paraNumero(valor: unknown): number {
  const numero = Number(valor);
  if (Number.isNaN(numero)) {
    return 0;
  }
  return numero;
}

function media(soma: number, quantidade: number): number {
  if (quantidade === 0) {
    return 0;
  }
  return soma / quantidade;
}

function arredondar(valor: number, casas: number): number {
  const fator = Math.pow(10, casas);
  return Math.round(valor * fator) / fator;
}

export function montarRegistros(
  producoes: ProducaoApi[],
  inspecoes: InspecaoApi[],
  maquinas: MaquinaApi[],
  pecas: PecaApi[],
): RegistroMonitor[] {
  const nomesMaquinas = new Map<number, string>();
  for (const maquina of maquinas) {
    nomesMaquinas.set(maquina.id_maquina, maquina.ds_maquina);
  }

  const nomesPecas = new Map<number, string>();
  for (const peca of pecas) {
    nomesPecas.set(peca.id_registro, peca.ds_peca);
  }

  const inspecoesPorRegistro = new Map<number, InspecaoApi>();
  for (const inspecao of inspecoes) {
    inspecoesPorRegistro.set(inspecao.id_registro, inspecao);
  }

  const registros: RegistroMonitor[] = [];

  for (const producao of producoes) {
    const inspecao = inspecoesPorRegistro.get(producao.id_registro);

    let nomeMaquina = nomesMaquinas.get(producao.id_maquina);
    if (nomeMaquina === undefined) {
      nomeMaquina = `Máquina ${producao.id_maquina}`;
    }

    let nomePeca = nomesPecas.get(producao.id_registro);
    if (nomePeca === undefined) {
      nomePeca = `Registro ${producao.id_registro}`;
    }

    let statusQualidade: string | null = null;
    let qualidadePct: number | null = null;
    let desperdicioPct: number | null = null;
    let pesoPecaG: number | null = null;

    if (inspecao !== undefined) {
      statusQualidade = String(inspecao.status_qualidade);
      // A API já devolve qualidade e desperdício em porcentagem (0 a 100).
      qualidadePct = paraNumero(inspecao.qualidade_pct);
      desperdicioPct = paraNumero(inspecao.desperdicio_pct);
      pesoPecaG = paraNumero(inspecao.peso_peca_g);
    }

    const dataHora = String(producao.data_hora);

    registros.push({
      idProducao: producao.id_producao,
      dataHora: dataHora,
      dia: dataHora.slice(0, 10),
      turno: String(producao.turno),
      pressaoInjecao: paraNumero(producao.pressao_injecao_bar),
      temperaturaCilindro: paraNumero(producao.temperatura_cilindro_c),
      temperaturaMolde: paraNumero(producao.temperatura_molde_c),
      consumoEnergia: paraNumero(producao.consumo_energia_kwh),
      materiaPrima: paraNumero(producao.materia_prima_kg),
      idMaquina: producao.id_maquina,
      nomeMaquina: nomeMaquina,
      idRegistro: producao.id_registro,
      nomePeca: nomePeca,
      statusQualidade: statusQualidade,
      qualidadePct: qualidadePct,
      desperdicioPct: desperdicioPct,
      pesoPecaG: pesoPecaG,
    });
  }

  registros.sort((a, b) => a.dataHora.localeCompare(b.dataHora));
  return registros;
}

export function filtrarRegistros(
  registros: RegistroMonitor[],
  filtros: FiltrosDados,
): RegistroMonitor[] {
  const resultado: RegistroMonitor[] = [];

  for (const registro of registros) {
    if (filtros.maquina !== "" && registro.nomeMaquina !== filtros.maquina) {
      continue;
    }
    if (filtros.turno !== "" && registro.turno !== filtros.turno) {
      continue;
    }
    if (filtros.de !== "" && registro.dia < filtros.de) {
      continue;
    }
    if (filtros.ate !== "" && registro.dia > filtros.ate) {
      continue;
    }
    resultado.push(registro);
  }

  return resultado;
}

export function filtrarUltimosDias(registros: RegistroMonitor[], dias: number): RegistroMonitor[] {
  if (dias === 0 || registros.length === 0) {
    return registros;
  }

  let ultimoDia = "";
  for (const registro of registros) {
    if (registro.dia > ultimoDia) {
      ultimoDia = registro.dia;
    }
  }

  const base = new Date(`${ultimoDia}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() - dias + 1);
  const primeiroDia = base.toISOString().slice(0, 10);

  const resultado: RegistroMonitor[] = [];
  for (const registro of registros) {
    if (registro.dia >= primeiroDia) {
      resultado.push(registro);
    }
  }
  return resultado;
}

export function calcularPeriodoRecente(
  registros: RegistroMonitor[],
  dias: number,
): { de: string; ate: string } {
  let ultimoDia = "";
  for (const registro of registros) {
    if (registro.dia > ultimoDia) {
      ultimoDia = registro.dia;
    }
  }
  if (ultimoDia === "") {
    return { de: "", ate: "" };
  }
  const base = new Date(`${ultimoDia}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() - dias + 1);
  return { de: base.toISOString().slice(0, 10), ate: ultimoDia };
}

export function listarTurnos(registros: RegistroMonitor[]): string[] {
  const turnos = new Set<string>();
  for (const registro of registros) {
    turnos.add(registro.turno);
  }
  return Array.from(turnos).sort();
}

export function calcularIndicadores(registros: RegistroMonitor[]): Indicadores {
  let somaCilindro = 0;
  let somaMolde = 0;
  let somaPressao = 0;
  let energiaTotal = 0;
  let materiaPrimaTotal = 0;
  let somaDesperdicio = 0;
  let somaQualidade = 0;
  let inspecoes = 0;
  let aprovadas = 0;
  let reprovadas = 0;

  for (const registro of registros) {
    somaCilindro += registro.temperaturaCilindro;
    somaMolde += registro.temperaturaMolde;
    somaPressao += registro.pressaoInjecao;
    energiaTotal += registro.consumoEnergia;
    materiaPrimaTotal += registro.materiaPrima;

    if (registro.statusQualidade !== null) {
      inspecoes += 1;
      somaDesperdicio += registro.desperdicioPct ?? 0;
      somaQualidade += registro.qualidadePct ?? 0;

      const status = registro.statusQualidade.toLowerCase();
      if (status === "aprovado") {
        aprovadas += 1;
      }
      if (status === "reprovado") {
        reprovadas += 1;
      }
    }
  }

  return {
    total: registros.length,
    temperaturaCilindroMedia: media(somaCilindro, registros.length),
    temperaturaMoldeMedia: media(somaMolde, registros.length),
    pressaoMedia: media(somaPressao, registros.length),
    energiaTotal: energiaTotal,
    materiaPrimaTotal: materiaPrimaTotal,
    desperdicioMedio: media(somaDesperdicio, inspecoes),
    qualidadeMedia: media(somaQualidade, inspecoes),
    inspecoes: inspecoes,
    aprovadas: aprovadas,
    reprovadas: reprovadas,
    taxaReprovacao: media(reprovadas * 100, inspecoes),
  };
}

export function agruparPorDia(registros: RegistroMonitor[]): PontoDia[] {
  const gruposPorDia = new Map<string, RegistroMonitor[]>();

  for (const registro of registros) {
    let grupo = gruposPorDia.get(registro.dia);
    if (grupo === undefined) {
      grupo = [];
      gruposPorDia.set(registro.dia, grupo);
    }
    grupo.push(registro);
  }

  const dias = Array.from(gruposPorDia.keys()).sort();
  const pontos: PontoDia[] = [];

  for (const dia of dias) {
    const grupo = gruposPorDia.get(dia);
    if (grupo === undefined) {
      continue;
    }
    const indicadores = calcularIndicadores(grupo);
    pontos.push({
      dia: dia,
      temperaturaCilindro: arredondar(indicadores.temperaturaCilindroMedia, 1),
      temperaturaMolde: arredondar(indicadores.temperaturaMoldeMedia, 1),
      pressao: arredondar(indicadores.pressaoMedia, 1),
      energia: arredondar(indicadores.energiaTotal, 1),
      materiaPrima: arredondar(indicadores.materiaPrimaTotal, 1),
      desperdicio: arredondar(indicadores.desperdicioMedio, 1),
      qualidade: arredondar(indicadores.qualidadeMedia, 1),
      aprovadas: indicadores.aprovadas,
      reprovadas: indicadores.reprovadas,
    });
  }

  return pontos;
}

export function resumirPorMaquina(registros: RegistroMonitor[]): ResumoMaquina[] {
  const gruposPorMaquina = new Map<string, RegistroMonitor[]>();

  for (const registro of registros) {
    let grupo = gruposPorMaquina.get(registro.nomeMaquina);
    if (grupo === undefined) {
      grupo = [];
      gruposPorMaquina.set(registro.nomeMaquina, grupo);
    }
    grupo.push(registro);
  }

  const nomes = Array.from(gruposPorMaquina.keys()).sort();
  const resumos: ResumoMaquina[] = [];

  for (const nomeMaquina of nomes) {
    const grupo = gruposPorMaquina.get(nomeMaquina);
    if (grupo === undefined) {
      continue;
    }
    const indicadores = calcularIndicadores(grupo);
    resumos.push({
      nomeMaquina: nomeMaquina,
      total: indicadores.total,
      temperaturaCilindroMedia: arredondar(indicadores.temperaturaCilindroMedia, 1),
      temperaturaMoldeMedia: arredondar(indicadores.temperaturaMoldeMedia, 1),
      pressaoMedia: arredondar(indicadores.pressaoMedia, 1),
      energiaTotal: arredondar(indicadores.energiaTotal, 1),
      materiaPrimaTotal: arredondar(indicadores.materiaPrimaTotal, 1),
      desperdicioMedio: arredondar(indicadores.desperdicioMedio, 1),
      qualidadeMedia: arredondar(indicadores.qualidadeMedia, 1),
      inspecoes: indicadores.inspecoes,
      aprovadas: indicadores.aprovadas,
      reprovadas: indicadores.reprovadas,
      taxaReprovacao: arredondar(indicadores.taxaReprovacao, 1),
    });
  }

  return resumos;
}
