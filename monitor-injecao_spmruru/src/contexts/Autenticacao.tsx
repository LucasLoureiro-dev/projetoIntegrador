import { createContext, useContext, useState, type ReactNode } from "react";

import { descobrirPerfil, ROTULO_PERFIL, type Perfil, type Sessao } from "@/lib/perfis";
import { listarTiposUsuario, listarUsuarios, type UsuarioApi } from "@/services/usuarios";

const CHAVE_SESSAO = "monitor_sessao";

type ContextoAutenticacao = {
  sessao: Sessao | null;
  entrar: (identificador: string, senha: string, perfilEscolhido: Perfil) => Promise<void>;
  sair: () => void;
};

const Contexto = createContext<ContextoAutenticacao | null>(null);

function lerSessaoSalva(): Sessao | null {
  try {
    const texto = window.localStorage.getItem(CHAVE_SESSAO);
    if (texto === null) {
      return null;
    }
    const dados = JSON.parse(texto) as Partial<Sessao>;
    if (
      typeof dados.id !== "number" ||
      typeof dados.nome !== "string" ||
      typeof dados.email !== "string"
    ) {
      return null;
    }
    if (dados.perfil !== "gerente" && dados.perfil !== "inspetor") {
      return null;
    }
    return { id: dados.id, nome: dados.nome, email: dados.email, perfil: dados.perfil };
  } catch {
    return null;
  }
}

function salvarSessao(sessao: Sessao): void {
  try {
    window.localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
  } catch {
    return;
  }
}

function apagarSessao(): void {
  try {
    window.localStorage.removeItem(CHAVE_SESSAO);
  } catch {
    return;
  }
}

export function ProvedorAutenticacao({ children }: { children: ReactNode }) {
  const [sessao, setSessao] = useState<Sessao | null>(lerSessaoSalva);

  async function entrar(
    identificador: string,
    senha: string,
    perfilEscolhido: Perfil,
  ): Promise<void> {
    const [usuarios, tipos] = await Promise.all([listarUsuarios(), listarTiposUsuario()]);

    const identificadorLimpo = identificador.trim().toLowerCase();
    const identificadorNumerico = identificador.replace(/\D/g, "");

    let encontrado: UsuarioApi | null = null;
    for (const usuario of usuarios) {
      const emailIgual = String(usuario.email).trim().toLowerCase() === identificadorLimpo;
      const cpfIgual =
        identificadorNumerico !== "" &&
        String(usuario.cpf).replace(/\D/g, "") === identificadorNumerico;
      if (emailIgual || cpfIgual) {
        encontrado = usuario;
        break;
      }
    }

    if (encontrado === null || String(encontrado.senha) !== senha) {
      throw new Error("E-mail ou senha inválidos.");
    }

    let descricaoTipo = "";
    for (const tipo of tipos) {
      if (tipo.id_tipo_usuario === encontrado.id_tipo_usuario) {
        descricaoTipo = String(tipo.ds_tipo_usuario);
        break;
      }
    }

    const perfilReal = descobrirPerfil(descricaoTipo);
    // Gerente tem acesso total: pode entrar pela opção Inspetor ou Gerente.
    // Já o inspetor só entra como Inspetor.
    if (perfilReal === "inspetor" && perfilEscolhido === "gerente") {
      throw new Error(`Este usuário não tem acesso como ${ROTULO_PERFIL[perfilEscolhido]}.`);
    }

    const novaSessao: Sessao = {
      id: encontrado.id,
      nome: String(encontrado.nome),
      email: String(encontrado.email),
      // Gerente que escolheu Inspetor entra na visão de inspetor; quem escolheu Gerente, na de gerente.
      perfil: perfilEscolhido,
    };

    salvarSessao(novaSessao);
    setSessao(novaSessao);
  }

  function sair(): void {
    apagarSessao();
    setSessao(null);
  }

  return <Contexto.Provider value={{ sessao, entrar, sair }}>{children}</Contexto.Provider>;
}

export function usarAutenticacao(): ContextoAutenticacao {
  const contexto = useContext(Contexto);
  if (contexto === null) {
    throw new Error("usarAutenticacao precisa estar dentro de ProvedorAutenticacao.");
  }
  return contexto;
}
