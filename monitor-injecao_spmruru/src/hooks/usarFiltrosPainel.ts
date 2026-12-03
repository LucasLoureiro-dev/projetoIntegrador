import { useSearchParams } from "react-router-dom";

import type { Criticidade } from "@/lib/alertas";

export type AbaPainel = "visao" | "graficos" | "financeiro";

export type FiltrosPainel = {
  maquina: string;
  turno: string;
  de: string;
  ate: string;
  aba: AbaPainel;
  criticidade: Criticidade | "";
};

const padraoData = /^\d{4}-\d{2}-\d{2}$/;

export function usarFiltrosPainel() {
  const [parametros, definirParametros] = useSearchParams();

  const deBruto = parametros.get("de") ?? "";
  const ateBruto = parametros.get("ate") ?? "";
  const abaBruta = parametros.get("aba");
  const criticidadeBruta = parametros.get("criticidade");

  let de = "";
  if (padraoData.test(deBruto)) {
    de = deBruto;
  }

  let ate = "";
  if (padraoData.test(ateBruto)) {
    ate = ateBruto;
  }

  let aba: AbaPainel = "visao";
  if (abaBruta === "graficos") {
    aba = "graficos";
  }
  if (abaBruta === "financeiro") {
    aba = "financeiro";
  }

  let criticidade: Criticidade | "" = "";
  if (
    criticidadeBruta === "critico" ||
    criticidadeBruta === "atencao" ||
    criticidadeBruta === "informativo"
  ) {
    criticidade = criticidadeBruta;
  }

  const filtros: FiltrosPainel = {
    maquina: (parametros.get("maquina") ?? "").slice(0, 100),
    turno: (parametros.get("turno") ?? "").slice(0, 100),
    de: de,
    ate: ate,
    aba: aba,
    criticidade: criticidade,
  };

  function atualizar(mudancas: Partial<FiltrosPainel>) {
    const novos = new URLSearchParams(parametros);
    const chaves = Object.keys(mudancas) as (keyof FiltrosPainel)[];

    for (const chave of chaves) {
      const valor = mudancas[chave];
      if (valor === undefined || valor === "" || (chave === "aba" && valor === "visao")) {
        novos.delete(chave);
      } else {
        novos.set(chave, valor);
      }
    }

    novos.delete("aviso");
    definirParametros(novos, { replace: true });
  }

  function limparFiltros() {
    const novos = new URLSearchParams();
    if (filtros.aba !== "visao") {
      novos.set("aba", filtros.aba);
    }
    definirParametros(novos, { replace: true });
  }

  const avisoRestrito = parametros.get("aviso") === "restrito";

  return { filtros, atualizar, limparFiltros, avisoRestrito };
}
