import { rotaPermitida, type Perfil } from "./perfis";

const PADRAO = "/painel";
const BASE = "http://redirect.invalid";

/**
 * Valida o destino pós-login (`?redirect=`). Aceita só caminhos internos
 * (nada de //outro-site, http://..., \\) que o perfil possa abrir, e devolve
 * path + query + hash reconstruídos pelo parser de URL, preservando os
 * query params do link compartilhado.
 */
export function destinoSeguro(valor: unknown, perfil: Perfil): string {
  if (typeof valor !== "string" || valor.length === 0 || valor.length > 2000) return PADRAO;
  if (!valor.startsWith("/") || valor.startsWith("//") || valor.includes("\\")) return PADRAO;

  let url: URL;
  try {
    url = new URL(valor, BASE);
  } catch {
    return PADRAO;
  }
  if (url.origin !== BASE) return PADRAO;
  if (!rotaPermitida(url.pathname, perfil)) return PADRAO;

  return url.pathname + url.search + url.hash;
}
