import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import { AppShell } from "@/components/AppShell";
import { RotaPorPerfil, RotaProtegida } from "@/components/RotaProtegida";
import { ProvedorAutenticacao } from "@/contexts/Autenticacao";
import { ProvedorTema } from "@/contexts/Tema";
import Gerencia from "@/pages/Gerencia";
import Inspetores from "@/pages/Inspetores";
import Login from "@/pages/Login";
import NaoEncontrada from "@/pages/NaoEncontrada";
import Painel from "@/pages/Painel";

function IrParaPainel() {
  const localizacao = useLocation();
  return <Navigate to={{ pathname: "/painel", search: localizacao.search, hash: localizacao.hash }} replace />;
}

export default function App() {
  return (
    <ProvedorTema>
      <BrowserRouter>
        <ProvedorAutenticacao>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<RotaProtegida />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<IrParaPainel />} />
              <Route path="/painel" element={<Painel />} />
              <Route element={<RotaPorPerfil perfis={["gerente"]} />}>
                <Route path="/gerencia" element={<Gerencia />} />
                <Route path="/inspetores" element={<Inspetores />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
        </ProvedorAutenticacao>
      </BrowserRouter>
    </ProvedorTema>
  );
}
