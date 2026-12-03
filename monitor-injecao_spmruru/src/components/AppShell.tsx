import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { usarAutenticacao } from "@/contexts/Autenticacao";
import { NOME_CLIENTE, NOME_DESENVOLVEDORA, MOSTRAR_CREDITO_DESENVOLVEDORA, NOME_SISTEMA } from "@/lib/marca";
import { BotaoTema } from "./BotaoTema";
import { MENU, ROTULO_PERFIL } from "@/lib/perfis";

export function AppShell() {
  const { sessao, sair } = usarAutenticacao();
  const navegar = useNavigate();

  if (sessao === null) {
    return null;
  }

  const itensVisiveis = MENU.filter((item) =>
    (item.perfis as readonly string[]).includes(sessao.perfil),
  );

  function aoSair() {
    sair();
    navegar("/login", { replace: true });
  }

  return (
    <div className="container-xxl py-3">
      <header className="card mb-3 cabecalho-app">
        <div className="card-body py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-3">
            <div className="marca">P</div>
            <div>
              <p className="mb-0 font-display fw-semibold small text-uppercase" style={{ letterSpacing: "0.15em" }}>{NOME_CLIENTE}</p>
              <p className="mb-0 text-secondary" style={{ fontSize: "0.7rem" }}>
                {NOME_SISTEMA}
              </p>
            </div>
          </div>

          <nav className="nav nav-pills" aria-label="Principal">
            {itensVisiveis.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? "nav-link py-1 active" : "nav-link py-1")}
              >
                {item.rotulo}
              </NavLink>
            ))}
          </nav>

          <div className="d-flex align-items-center gap-3 small">
            <span>
              <b>{sessao.nome}</b>{" "}
              <span className="text-secondary">· {ROTULO_PERFIL[sessao.perfil]}</span>
            </span>
            <BotaoTema />
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={aoSair}>
              Sair
            </button>
          </div>
        </div>
      </header>
      <Outlet />
      {MOSTRAR_CREDITO_DESENVOLVEDORA && (
        <p className="text-center text-secondary mt-4 mb-0" style={{ fontSize: "0.72rem" }}>
          {NOME_CLIENTE} · {NOME_SISTEMA} · Desenvolvido por {NOME_DESENVOLVEDORA}
        </p>
      )}
    </div>
  );
}
