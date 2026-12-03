import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Tema = "claro" | "escuro";

const CHAVE_TEMA = "monitor_tema";

type ContextoTema = {
  tema: Tema;
  alternarTema: () => void;
};

const Contexto = createContext<ContextoTema | null>(null);

function lerTemaSalvo(): Tema {
  try {
    const valor = window.localStorage.getItem(CHAVE_TEMA);
    if (valor === "claro" || valor === "escuro") {
      return valor;
    }
  } catch {
    return "escuro";
  }
  return "escuro";
}

export function ProvedorTema({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(lerTemaSalvo);

  useEffect(() => {
    let valorBootstrap = "dark";
    if (tema === "claro") {
      valorBootstrap = "light";
    }
    document.documentElement.setAttribute("data-bs-theme", valorBootstrap);
    try {
      window.localStorage.setItem(CHAVE_TEMA, tema);
    } catch {
      return;
    }
  }, [tema]);

  function alternarTema() {
    if (tema === "escuro") {
      setTema("claro");
    } else {
      setTema("escuro");
    }
  }

  return <Contexto.Provider value={{ tema, alternarTema }}>{children}</Contexto.Provider>;
}

export function usarTema(): ContextoTema {
  const contexto = useContext(Contexto);
  if (contexto === null) {
    throw new Error("usarTema precisa estar dentro de ProvedorTema.");
  }
  return contexto;
}
