export function formatarNumero(valor: number, casas: number): string {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

export function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarDataHora(dataHora: string): string {
  const partes = dataHora.split("T");
  const parteData = partes[0] ?? "";
  const parteHora = partes[1] ?? "";
  const itensData = parteData.split("-");
  const ano = itensData[0] ?? "";
  const mes = itensData[1] ?? "";
  const dia = itensData[2] ?? "";
  return `${dia}/${mes}/${ano} ${parteHora.slice(0, 5)}`;
}

export function formatarDia(dia: string): string {
  const itens = dia.split("-");
  const mes = itens[1] ?? "";
  const diaDoMes = itens[2] ?? "";
  return `${diaDoMes}/${mes}`;
}
