import { Navigate, Outlet, useLocation } from "react-router-dom";

import { usarAutenticacao } from "@/contexts/Autenticacao";
import type { Perfil } from "@/lib/perfis";

export function RotaProtegida() {
  const { sessao } = usarAutenticacao();
  const localizacao = useLocation();

  if (sessao === null) {
    const destino = localizacao.pathname + localizacao.search + localizacao.hash;
    return <Navigate to={`/login?redirecionar=${encodeURIComponent(destino)}`} replace />;
  }

  return <Outlet />;
}

export function RotaPorPerfil({ perfis }: { perfis: readonly Perfil[] }) {
  const { sessao } = usarAutenticacao();

  if (sessao === null) {
    return null;
  }

  if (!perfis.includes(sessao.perfil)) {
    return <Navigate to="/painel?aviso=restrito" replace />;
  }

  return <Outlet />;
}
