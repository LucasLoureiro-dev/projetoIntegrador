import { Moon, Sun } from "lucide-react";

import { usarTema } from "@/contexts/Tema";

export function BotaoTema() {
  const { tema, alternarTema } = usarTema();

  let rotulo = "Mudar para o tema claro";
  if (tema === "claro") {
    rotulo = "Mudar para o tema escuro";
  }

  return (
    <button
      type="button"
      className="btn-tema"
      onClick={alternarTema}
      aria-label={rotulo}
      title={rotulo}
    >
      {tema === "escuro" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
