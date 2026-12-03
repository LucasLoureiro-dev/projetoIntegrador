import { useEffect, useState } from "react";

import { montarRegistros, type RegistroMonitor } from "@/lib/dados";
import {
  listarInspecoes,
  listarMaquinas,
  listarPecas,
  listarProducao,
  type MaquinaApi,
} from "@/services/monitor";

export function usarDadosMonitor() {
  const [registros, setRegistros] = useState<RegistroMonitor[]>([]);
  const [maquinas, setMaquinas] = useState<MaquinaApi[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const [listaMaquinas, listaPecas, listaProducao, listaInspecoes] = await Promise.all([
          listarMaquinas(),
          listarPecas(),
          listarProducao(),
          listarInspecoes(),
        ]);
        if (cancelado) {
          return;
        }
        setMaquinas(listaMaquinas);
        setRegistros(montarRegistros(listaProducao, listaInspecoes, listaMaquinas, listaPecas));
      } catch (erroCapturado) {
        if (cancelado) {
          return;
        }
        if (erroCapturado instanceof Error) {
          setErro(erroCapturado.message);
        } else {
          setErro("Erro ao carregar os dados.");
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [tentativa]);

  function recarregar() {
    setTentativa(tentativa + 1);
  }

  return { registros, maquinas, carregando, erro, recarregar };
}
