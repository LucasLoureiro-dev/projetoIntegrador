import { buscarDados } from "./api";

export type MaquinaApi = {
  id_maquina: number;
  ds_maquina: string;
  ds_setor?: string | null;
};

export type PecaApi = {
  id_registro: number;
  ds_peca: string;
};

export type ProducaoApi = {
  id_producao: number;
  data_hora: string;
  turno: string;
  pressao_injecao_bar: number;
  temperatura_cilindro_c: number;
  temperatura_molde_c: number;
  consumo_energia_kwh: number;
  materia_prima_kg: number;
  id_maquina: number;
  id_registro: number;
};

export type InspecaoApi = {
  id_inspecao: number;
  id_registro: number;
  id_usuario: number;
  peso_peca_g: number;
  qualidade_pct: number;
  desperdicio_pct: number;
  status_qualidade: string;
};

export function listarMaquinas(): Promise<MaquinaApi[]> {
  return buscarDados<MaquinaApi[]>("/maquinas");
}

export function listarPecas(): Promise<PecaApi[]> {
  return buscarDados<PecaApi[]>("/peca");
}

export function listarProducao(): Promise<ProducaoApi[]> {
  return buscarDados<ProducaoApi[]>("/producao");
}

export function listarInspecoes(): Promise<InspecaoApi[]> {
  return buscarDados<InspecaoApi[]>("/inspecao_qualidade");
}
