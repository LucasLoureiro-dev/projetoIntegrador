import { describe, expect, it } from "vitest";

import { destinoSeguro } from "./redirect";

describe("destinoSeguro", () => {
  it("mantém path e query params do link compartilhado", () => {
    const url = "/painel?maquina=Injetora%2002&aba=historico&status=alerta&id=2026-11-12";
    expect(destinoSeguro(url, "gerente")).toBe(url);
    expect(destinoSeguro(url, "inspetor")).toBe(url);
  });

  it("inspetor não é levado a rota de gerente", () => {
    expect(destinoSeguro("/gerencia?aba=usuarios", "inspetor")).toBe("/painel");
    expect(destinoSeguro("/gerencia?aba=usuarios", "gerente")).toBe("/gerencia?aba=usuarios");
  });

  it("rejeita destinos externos ou malformados (open redirect)", () => {
    for (const ruim of ["//evil.com", "https://evil.com/painel", "/\\evil.com", "/\t/evil.com", "javascript:alert(1)", "", undefined, 42]) {
      expect(destinoSeguro(ruim, "gerente")).toBe("/painel");
    }
  });

  it("rotas desconhecidas e a própria tela de login caem no padrão", () => {
    expect(destinoSeguro("/", "gerente")).toBe("/painel");
    expect(destinoSeguro("/qualquer", "gerente")).toBe("/painel");
  });
});
