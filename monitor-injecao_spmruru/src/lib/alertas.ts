import type { RegistroMonitor } from "./dados";
import { formatarNumero } from "./formatos";

export type Criticidade = "critico" | "atencao" | "informativo";

export const ROTULO_CRITICIDADE: Record<Criticidade, string> = {
  critico: "Crítico",
  atencao: "Atenção",
  informativo: "Informativo",
};

export const CLASSE_BADGE: Record<Criticidade, string> = {
  critico: "bg-danger",
  atencao: "bg-warning text-dark",
  informativo: "bg-info text-dark",
};

// Limites que disparam os alertas. Ajuste aqui se precisar de mais ou menos sensibilidade.
export const LIMITES = {
  temperaturaCilindroAtencao: 240,
  temperaturaCilindroCritica: 260,
  temperaturaMoldeAtencao: 58,
  temperaturaMoldeCritica: 65,
  pressaoAtencao: 1050,
  pressaoCritica: 1150,
  desperdicioAtencao: 8,
  desperdicioCritico: 12,
  energiaInformativo: 45,
};

export type Alerta = {
  id: string;
  dataHora: string;
  criticidade: Criticidade;
  descricao: string;
  nomeMaquina: string;
};

function criarAlerta(
  registro: RegistroMonitor,
  sufixo: string,
  criticidade: Criticidade,
  descricao: string,
): Alerta {
  return {
    id: `${registro.idProducao}-${sufixo}`,
    dataHora: registro.dataHora,
    criticidade: criticidade,
    descricao: descricao,
    nomeMaquina: registro.nomeMaquina,
  };
}

export function gerarAlertas(registros: RegistroMonitor[]): Alerta[] {
  const alertas: Alerta[] = [];

  for (const registro of registros) {
    const cilindro = formatarNumero(registro.temperaturaCilindro, 1);
    if (registro.temperaturaCilindro >= LIMITES.temperaturaCilindroCritica) {
      alertas.push(
        criarAlerta(
          registro,
          "cilindro",
          "critico",
          `Temperatura do cilindro em ${cilindro} °C, acima do limite crítico de ${LIMITES.temperaturaCilindroCritica} °C.`,
        ),
      );
    } else if (registro.temperaturaCilindro >= LIMITES.temperaturaCilindroAtencao) {
      alertas.push(
        criarAlerta(
          registro,
          "cilindro",
          "atencao",
          `Temperatura do cilindro em ${cilindro} °C, acima de ${LIMITES.temperaturaCilindroAtencao} °C.`,
        ),
      );
    }

    const molde = formatarNumero(registro.temperaturaMolde, 1);
    if (registro.temperaturaMolde >= LIMITES.temperaturaMoldeCritica) {
      alertas.push(
        criarAlerta(
          registro,
          "molde",
          "critico",
          `Temperatura do molde em ${molde} °C, acima do limite crítico de ${LIMITES.temperaturaMoldeCritica} °C.`,
        ),
      );
    } else if (registro.temperaturaMolde >= LIMITES.temperaturaMoldeAtencao) {
      alertas.push(
        criarAlerta(
          registro,
          "molde",
          "atencao",
          `Temperatura do molde em ${molde} °C, acima de ${LIMITES.temperaturaMoldeAtencao} °C.`,
        ),
      );
    }

    const pressao = formatarNumero(registro.pressaoInjecao, 1);
    if (registro.pressaoInjecao >= LIMITES.pressaoCritica) {
      alertas.push(
        criarAlerta(
          registro,
          "pressao",
          "critico",
          `Pressão de injeção em ${pressao} bar, acima do limite crítico de ${LIMITES.pressaoCritica} bar.`,
        ),
      );
    } else if (registro.pressaoInjecao >= LIMITES.pressaoAtencao) {
      alertas.push(
        criarAlerta(
          registro,
          "pressao",
          "atencao",
          `Pressão de injeção em ${pressao} bar, acima de ${LIMITES.pressaoAtencao} bar.`,
        ),
      );
    }

    if (registro.desperdicioPct !== null) {
      const desperdicio = formatarNumero(registro.desperdicioPct, 1);
      if (registro.desperdicioPct >= LIMITES.desperdicioCritico) {
        alertas.push(
          criarAlerta(
            registro,
            "desperdicio",
            "critico",
            `Desperdício de ${desperdicio}% em ${registro.nomePeca}, acima do limite crítico de ${LIMITES.desperdicioCritico}%.`,
          ),
        );
      } else if (registro.desperdicioPct >= LIMITES.desperdicioAtencao) {
        alertas.push(
          criarAlerta(
            registro,
            "desperdicio",
            "atencao",
            `Desperdício de ${desperdicio}% em ${registro.nomePeca}, acima de ${LIMITES.desperdicioAtencao}%.`,
          ),
        );
      }
    }

    if (registro.statusQualidade !== null && registro.statusQualidade.toLowerCase() === "reprovado") {
      alertas.push(
        criarAlerta(
          registro,
          "reprovada",
          "atencao",
          `Peça reprovada na inspeção de qualidade (${registro.nomePeca}).`,
        ),
      );
    }

    if (registro.consumoEnergia >= LIMITES.energiaInformativo) {
      alertas.push(
        criarAlerta(
          registro,
          "energia",
          "informativo",
          `Consumo de energia de ${formatarNumero(registro.consumoEnergia, 1)} kWh, acima de ${LIMITES.energiaInformativo} kWh.`,
        ),
      );
    }
  }

  alertas.sort((a, b) => b.dataHora.localeCompare(a.dataHora));
  return alertas;
}
