import type { RegistroMonitor } from "./dados";

export const PARAMETROS_FINANCEIROS = {
  custoMateriaPrimaPorKg: 14,
  custoEnergiaPorKwh: 0.85,
  custoFixoPorRegistro: 60,
  precoVendaPorPeca: 3.2,
  pesoPadraoPecaG: 90,
  fracaoBoaSemInspecao: 0.95,
  fatorLoteReprovado: 0.6,
};

export type ResultadoFinanceiro = {
  pecasTotal: number;
  pecasBoas: number;
  pecasRefugo: number;
  receita: number;
  custo: number;
  resultado: number;
  lucro: number;
  prejuizo: number;
};

export type PontoFinanceiro = ResultadoFinanceiro & {
  dia: string;
  resultadoAcumulado: number;
};

export type FinanceiroMaquina = ResultadoFinanceiro & {
  nomeMaquina: string;
};

function arredondar(valor: number, casas: number): number {
  const fator = Math.pow(10, casas);
  return Math.round(valor * fator) / fator;
}

function criarResultadoVazio(): ResultadoFinanceiro {
  return {
    pecasTotal: 0,
    pecasBoas: 0,
    pecasRefugo: 0,
    receita: 0,
    custo: 0,
    resultado: 0,
    lucro: 0,
    prejuizo: 0,
  };
}

export function calcularResultadoRegistro(registro: RegistroMonitor): ResultadoFinanceiro {
  let pesoPeca = PARAMETROS_FINANCEIROS.pesoPadraoPecaG;
  if (registro.pesoPecaG !== null && registro.pesoPecaG > 0) {
    pesoPeca = registro.pesoPecaG;
  }

  const pecasTotal = (registro.materiaPrima * 1000) / pesoPeca;

  let fracaoBoa = PARAMETROS_FINANCEIROS.fracaoBoaSemInspecao;
  if (registro.qualidadePct !== null) {
    fracaoBoa = registro.qualidadePct / 100;
  }
  if (fracaoBoa < 0) {
    fracaoBoa = 0;
  }
  if (fracaoBoa > 1) {
    fracaoBoa = 1;
  }
  if (registro.statusQualidade !== null && registro.statusQualidade.toLowerCase() === "reprovado") {
    fracaoBoa = fracaoBoa * PARAMETROS_FINANCEIROS.fatorLoteReprovado;
  }

  const pecasBoas = pecasTotal * fracaoBoa;
  const pecasRefugo = pecasTotal - pecasBoas;
  const receita = pecasBoas * PARAMETROS_FINANCEIROS.precoVendaPorPeca;
  const custo =
    registro.materiaPrima * PARAMETROS_FINANCEIROS.custoMateriaPrimaPorKg +
    registro.consumoEnergia * PARAMETROS_FINANCEIROS.custoEnergiaPorKwh +
    PARAMETROS_FINANCEIROS.custoFixoPorRegistro;
  const resultado = receita - custo;

  let lucro = 0;
  let prejuizo = 0;
  if (resultado > 0) {
    lucro = resultado;
  } else {
    prejuizo = -resultado;
  }

  return { pecasTotal, pecasBoas, pecasRefugo, receita, custo, resultado, lucro, prejuizo };
}

export function somarResultados(registros: RegistroMonitor[]): ResultadoFinanceiro {
  const total = criarResultadoVazio();

  for (const registro of registros) {
    const parcial = calcularResultadoRegistro(registro);
    total.pecasTotal += parcial.pecasTotal;
    total.pecasBoas += parcial.pecasBoas;
    total.pecasRefugo += parcial.pecasRefugo;
    total.receita += parcial.receita;
    total.custo += parcial.custo;
    total.resultado += parcial.resultado;
    total.lucro += parcial.lucro;
    total.prejuizo += parcial.prejuizo;
  }

  return total;
}

export function agruparFinanceiroPorDia(registros: RegistroMonitor[]): PontoFinanceiro[] {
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
  const pontos: PontoFinanceiro[] = [];
  let acumulado = 0;

  for (const dia of dias) {
    const grupo = gruposPorDia.get(dia);
    if (grupo === undefined) {
      continue;
    }
    const total = somarResultados(grupo);
    acumulado += total.resultado;
    pontos.push({
      dia: dia,
      pecasTotal: Math.round(total.pecasTotal),
      pecasBoas: Math.round(total.pecasBoas),
      pecasRefugo: Math.round(total.pecasRefugo),
      receita: arredondar(total.receita, 2),
      custo: arredondar(total.custo, 2),
      resultado: arredondar(total.resultado, 2),
      lucro: arredondar(total.lucro, 2),
      prejuizo: arredondar(total.prejuizo, 2),
      resultadoAcumulado: arredondar(acumulado, 2),
    });
  }

  return pontos;
}

export function resumirFinanceiroPorMaquina(registros: RegistroMonitor[]): FinanceiroMaquina[] {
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
  const resumos: FinanceiroMaquina[] = [];

  for (const nomeMaquina of nomes) {
    const grupo = gruposPorMaquina.get(nomeMaquina);
    if (grupo === undefined) {
      continue;
    }
    const total = somarResultados(grupo);
    resumos.push({
      nomeMaquina: nomeMaquina,
      pecasTotal: Math.round(total.pecasTotal),
      pecasBoas: Math.round(total.pecasBoas),
      pecasRefugo: Math.round(total.pecasRefugo),
      receita: arredondar(total.receita, 2),
      custo: arredondar(total.custo, 2),
      resultado: arredondar(total.resultado, 2),
      lucro: arredondar(total.lucro, 2),
      prejuizo: arredondar(total.prejuizo, 2),
    });
  }

  return resumos;
}
