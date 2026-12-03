import { ArrowLeft, ArrowRight, ClipboardCheck, Lock, Mail, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Navigate, useSearchParams } from "react-router-dom";

import { BotaoTema } from "@/components/BotaoTema";
import { LogoCubo } from "@/components/DecoracaoLogin";
import { usarAutenticacao } from "@/contexts/Autenticacao";
import {
  MOSTRAR_CREDITO_DESENVOLVEDORA,
  NOME_CLIENTE,
  NOME_DESENVOLVEDORA,
  NOME_SISTEMA,
} from "@/lib/marca";
import { ROTULO_PERFIL, type Perfil } from "@/lib/perfis";
import { destinoSeguro } from "@/lib/redirect";

export default function Login() {
  const { sessao, entrar } = usarAutenticacao();
  const [parametros, definirParametros] = useSearchParams();

  const [identificador, setIdentificador] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const destino = parametros.get("redirecionar");
  const perfilBruto = parametros.get("perfil");

  let perfilEscolhido: Perfil | null = null;
  if (perfilBruto === "gerente" || perfilBruto === "inspetor") {
    perfilEscolhido = perfilBruto;
  }

  if (sessao !== null) {
    return <Navigate to={destinoSeguro(destino, sessao.perfil)} replace />;
  }

  function escolherPerfil(perfil: Perfil | null) {
    const novos = new URLSearchParams(parametros);
    if (perfil === null) {
      novos.delete("perfil");
    } else {
      novos.set("perfil", perfil);
    }
    setErro(null);
    setSenha("");
    definirParametros(novos, { replace: true });
  }

  async function aoEntrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (perfilEscolhido === null) {
      return;
    }
    setErro(null);
    setEnviando(true);
    try {
      await entrar(identificador, senha, perfilEscolhido);
    } catch (erroCapturado) {
      setSenha("");
      if (erroCapturado instanceof Error) {
        setErro(erroCapturado.message);
      } else {
        setErro("Não foi possível entrar. Tente novamente.");
      }
      setEnviando(false);
    }
  }

  return (
    <div className="login-escuro min-vh-100 d-flex align-items-center justify-content-center justify-content-lg-end p-3 pe-lg-5">
      <div className="login-topo">
        <BotaoTema />
      </div>

      <div className="login-arte d-none d-lg-block">
        <img src="/injetora.webp" alt="Máquina injetora de plástico" />
        <p className="login-legenda">
          <span className="login-marca">{NOME_CLIENTE}</span>
          <span>{NOME_SISTEMA}</span>
        </p>
      </div>

      <div className="login-painel">
        <div className="text-center mb-3">
          <LogoCubo />
        </div>
        <h1 className="login-titulo mb-4">Bem-vindo de volta</h1>

        {destino !== null && (
          <div className="alert alert-info py-2 small" role="status">
            Faça login para abrir o link compartilhado.
          </div>
        )}

        {perfilEscolhido === null && (
          <div>
            <p className="login-rotulo text-center mb-3">Como você vai entrar?</p>
            <div className="d-grid gap-3">
              <button type="button" className="perfil-escuro" onClick={() => escolherPerfil("inspetor")}>
                <ClipboardCheck size={30} className="icone" aria-hidden="true" />
                <span>
                  <span className="titulo">Inspetor</span>
                  <span className="descricao">Acompanha máquinas, alertas e qualidade.</span>
                </span>
              </button>
              <button type="button" className="perfil-escuro" onClick={() => escolherPerfil("gerente")}>
                <ShieldCheck size={30} className="icone" aria-hidden="true" />
                <span>
                  <span className="titulo">Gerente</span>
                  <span className="descricao">Acesso total, financeiro e gestão de inspetores.</span>
                </span>
              </button>
            </div>
          </div>
        )}

        {perfilEscolhido !== null && (
          <form onSubmit={aoEntrar} noValidate>
            <button
              type="button"
              className="btn btn-link link-ouro p-0 mb-3 d-inline-flex align-items-center gap-1"
              onClick={() => escolherPerfil(null)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Trocar perfil · {ROTULO_PERFIL[perfilEscolhido]}
            </button>

            {erro !== null && (
              <div className="alert alert-danger py-2 small" role="alert">
                {erro}
              </div>
            )}

            <div className="mb-3">
              <label htmlFor="identificador" className="login-rotulo">
                E-mail ou CPF
              </label>
              <div className="campo-icone">
                <Mail size={16} aria-hidden="true" />
                <input
                  id="identificador"
                  type="text"
                  className="form-control"
                  placeholder="voce@exemplo.com"
                  autoComplete="username"
                  value={identificador}
                  onChange={(evento) => setIdentificador(evento.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="senha" className="login-rotulo">
                Senha
              </label>
              <div className="campo-icone">
                <Lock size={16} aria-hidden="true" />
                <input
                  id="senha"
                  type="password"
                  className="form-control"
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  value={senha}
                  onChange={(evento) => setSenha(evento.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-ouro w-100 d-flex align-items-center justify-content-center gap-2"
              disabled={enviando || identificador === "" || senha === ""}
            >
              {enviando ? "Entrando…" : "Entrar"}
              {!enviando && <ArrowRight size={18} aria-hidden="true" />}
            </button>
          </form>
        )}

        <p className="login-rodape text-center mt-4 mb-0">
          {NOME_CLIENTE} · {NOME_SISTEMA}
          {MOSTRAR_CREDITO_DESENVOLVEDORA && (
            <>
              <br />
              Desenvolvido por {NOME_DESENVOLVEDORA}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
