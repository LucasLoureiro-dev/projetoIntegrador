import type { MaquinaApi } from "@/services/monitor";

import { LIMITES, type Alerta } from "./alertas";
import type { RegistroMonitor } from "./dados";

export type StatusMaquina = "operando" | "atencao" | "critico" | "sem_leitura";

export type CartaoMaquina = {
  idMaquina: number;
  nomeMaquina: string;
  setor: string | null;
  status: StatusMaquina;
  ultimaLeitura: string | null;
  temperaturaCilindro: number | null;
  temperaturaMolde: number | null;
  pressao: number | null;
  qualidadePct: number | null;
  registros: number;
  alertasCriticos: number;
  alertasAtencao: number;
};

export function descobrirStatus(registro: RegistroMonitor): StatusMaquina {
  const critico =
    registro.temperaturaCilindro >= LIMITES.temperaturaCilindroCritica ||
    registro.temperaturaMolde >= LIMITES.temperaturaMoldeCritica ||
    registro.pressaoInjecao >= LIMITES.pressaoCritica;
  if (critico) {
    return "critico";
  }

  const atencao =
    registro.temperaturaCilindro >= LIMITES.temperaturaCilindroAtencao ||
    registro.temperaturaMolde >= LIMITES.temperaturaMoldeAtencao ||
    registro.pressaoInjecao >= LIMITES.pressaoAtencao;
  if (atencao) {
    return "atencao";
  }

  return "operando";
}

export function montarCartoes(
  maquinas: MaquinaApi[],
  registros: RegistroMonitor[],
  alertas: Alerta[],
): CartaoMaquina[] {
  const ultimosRegistros = new Map<string, RegistroMonitor>();
  const quantidadePorMaquina = new Map<string, number>();

  for (const registro of registros) {
    const anterior = ultimosRegistros.get(registro.nomeMaquina);
    if (anterior === undefined || registro.dataHora >= anterior.dataHora) {
      ultimosRegistros.set(registro.nomeMaquina, registro);
    }
    const quantidade = quantidadePorMaquina.get(registro.nomeMaquina) ?? 0;
    quantidadePorMaquina.set(registro.nomeMaquina, quantidade + 1);
  }

  const criticosPorMaquina = new Map<string, number>();
  const atencaoPorMaquina = new Map<string, number>();

  for (const alerta of alertas) {
    if (alerta.criticidade === "critico") {
      const quantidade = criticosPorMaquina.get(alerta.nomeMaquina) ?? 0;
      criticosPorMaquina.set(alerta.nomeMaquina, quantidade + 1);
    }
    if (alerta.criticidade === "atencao") {
      const quantidade = atencaoPorMaquina.get(alerta.nomeMaquina) ?? 0;
      atencaoPorMaquina.set(alerta.nomeMaquina, quantidade + 1);
    }
  }

  const cartoes: CartaoMaquina[] = [];

  for (const maquina of maquinas) {
    const nomeMaquina = String(maquina.ds_maquina);
    const ultimo = ultimosRegistros.get(nomeMaquina);

    let setor: string | null = null;
    if (maquina.ds_setor !== undefined && maquina.ds_setor !== null && maquina.ds_setor !== "") {
      setor = String(maquina.ds_setor);
    }

    let status: StatusMaquina = "sem_leitura";
    let ultimaLeitura: string | null = null;
    let temperaturaCilindro: number | null = null;
    let temperaturaMolde: number | null = null;
    let pressao: number | null = null;
    let qualidadePct: number | null = null;

    if (ultimo !== undefined) {
      status = descobrirStatus(ultimo);
      ultimaLeitura = ultimo.dataHora;
      temperaturaCilindro = ultimo.temperaturaCilindro;
      temperaturaMolde = ultimo.temperaturaMolde;
      pressao = ultimo.pressaoInjecao;
      qualidadePct = ultimo.qualidadePct;
    }

    cartoes.push({
      idMaquina: maquina.id_maquina,
      nomeMaquina: nomeMaquina,
      setor: setor,
      status: status,
      ultimaLeitura: ultimaLeitura,
      temperaturaCilindro: temperaturaCilindro,
      temperaturaMolde: temperaturaMolde,
      pressao: pressao,
      qualidadePct: qualidadePct,
      registros: quantidadePorMaquina.get(nomeMaquina) ?? 0,
      alertasCriticos: criticosPorMaquina.get(nomeMaquina) ?? 0,
      alertasAtencao: atencaoPorMaquina.get(nomeMaquina) ?? 0,
    });
  }

  return cartoes;
}
