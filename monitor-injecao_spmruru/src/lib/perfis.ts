export const PERFIS = ["gerente", "inspetor"] as const;
export type Perfil = (typeof PERFIS)[number];

export const ROTULO_PERFIL: Record<Perfil, string> = {
  gerente: "Gerente",
  inspetor: "Inspetor",
};

export type Sessao = {
  id: number;
  nome: string;
  email: string;
  perfil: Perfil;
};

export const ROTAS_PROTEGIDAS: Record<string, readonly Perfil[]> = {
  "/painel": ["gerente", "inspetor"],
  "/gerencia": ["gerente"],
  "/inspetores": ["gerente"],
};

export const MENU = [
  { to: "/painel", rotulo: "Painel", perfis: ["gerente", "inspetor"] },
  { to: "/gerencia", rotulo: "Gerência", perfis: ["gerente"] },
  { to: "/inspetores", rotulo: "Inspetores", perfis: ["gerente"] },
] as const;

export function rotaPermitida(caminho: string, perfil: Perfil): boolean {
  const limpo = caminho.replace(/\/+$/, "") || "/";
  return ROTAS_PROTEGIDAS[limpo]?.includes(perfil) ?? false;
}

export function ehTipoInspetor(descricaoTipo: string): boolean {
  return descricaoTipo.toLowerCase().includes("inspetor");
}

export function descobrirPerfil(descricaoTipo: string): Perfil {
  const texto = descricaoTipo.toLowerCase();
  if (texto.includes("gerente")) {
    return "gerente";
  }
  return "inspetor";
}
