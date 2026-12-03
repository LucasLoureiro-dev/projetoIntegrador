import { Trash2, UserPlus, X } from "lucide-react";
import { useState, type FormEvent } from "react";

import { EstadoVazio } from "@/components/Estados";

type Turno = "Manhã" | "Tarde" | "Noite";
type Situacao = "Ativo" | "Parado" | "Em intervalo";

type Inspetor = {
  id: number;
  nome: string;
  turno: Turno;
  situacao: Situacao;
};

const TURNOS: Turno[] = ["Manhã", "Tarde", "Noite"];
const SITUACOES: Situacao[] = ["Ativo", "Parado", "Em intervalo"];
const LIMITE_INSPETORES = 5;

const CLASSE_SITUACAO: Record<Situacao, string> = {
  Ativo: "bg-success",
  Parado: "bg-secondary",
  "Em intervalo": "bg-warning text-dark",
};

const INSPETORES_INICIAIS: Inspetor[] = [
  { id: 1, nome: "Lucas Loureiro", turno: "Manhã", situacao: "Ativo" },
  { id: 2, nome: "Luiz Fernando Rodrigues", turno: "Noite", situacao: "Ativo" },
  { id: 3, nome: "Kauã Garcia Basilio", turno: "Tarde", situacao: "Parado" },
  { id: 4, nome: "Rafael Feitosa", turno: "Manhã", situacao: "Em intervalo" },
];

// Guardado fora do componente para a lista não "voltar" ao trocar de tela.
// Ao recarregar a página (F5) a lista inicial volta.
let listaAtual: Inspetor[] = INSPETORES_INICIAIS;
let proximoId = 100;

export default function Inspetores() {
  const [inspetores, setInspetores] = useState<Inspetor[]>(listaAtual);
  const [aviso, setAviso] = useState<string | null>(null);

  const [nome, setNome] = useState("");
  const [turno, setTurno] = useState<Turno>("Manhã");
  const [situacao, setSituacao] = useState<Situacao>("Ativo");
  const [erroFormulario, setErroFormulario] = useState<string | null>(null);
  const [sucessoFormulario, setSucessoFormulario] = useState<string | null>(null);

  function atualizarLista(nova: Inspetor[]) {
    listaAtual = nova;
    setInspetores(nova);
  }

  function aoAdicionar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErroFormulario(null);
    setSucessoFormulario(null);
    setAviso(null);

    const nomeLimpo = nome.trim();
    if (nomeLimpo.length < 2) {
      setErroFormulario("Informe o nome completo.");
      return;
    }
    if (inspetores.length >= LIMITE_INSPETORES) {
      setErroFormulario(`Limite de ${LIMITE_INSPETORES} inspetores atingido.`);
      return;
    }

    proximoId += 1;
    atualizarLista([
      ...inspetores,
      { id: proximoId, nome: nomeLimpo, turno: turno, situacao: situacao },
    ]);
    setNome("");
    setSucessoFormulario(`${nomeLimpo} foi adicionado como inspetor.`);
  }

  function aoExcluir(inspetor: Inspetor) {
    setErroFormulario(null);
    setSucessoFormulario(null);
    atualizarLista(inspetores.filter((item) => item.id !== inspetor.id));
    setAviso(`Você demitiu ${inspetor.nome}.`);
  }

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <h1 className="h4 mb-0">Inspetores da fábrica</h1>
        <span className="badge text-bg-secondary fs-6">
          {inspetores.length} de {LIMITE_INSPETORES} inspetores
        </span>
      </div>

      {aviso !== null && (
        <div
          className="alert alert-danger d-flex align-items-center justify-content-between gap-2 py-2"
          role="status"
        >
          <span className="fw-semibold">{aviso}</span>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger d-inline-flex align-items-center"
            aria-label="Fechar aviso"
            onClick={() => setAviso(null)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="row g-3">
        <div className="col-12 col-lg-4">
          <form className="card h-100" onSubmit={aoAdicionar} noValidate>
            <div className="card-body">
              <h2 className="h6 d-flex align-items-center gap-2">
                <UserPlus size={18} aria-hidden="true" />
                Adicionar inspetor
              </h2>

              {erroFormulario !== null && (
                <div className="alert alert-danger py-2 small" role="alert">
                  {erroFormulario}
                </div>
              )}
              {sucessoFormulario !== null && (
                <div className="alert alert-success py-2 small" role="status">
                  {sucessoFormulario}
                </div>
              )}

              <div className="mb-2">
                <label htmlFor="inspetorNome" className="form-label rotulo">
                  Nome completo
                </label>
                <input
                  id="inspetorNome"
                  type="text"
                  className="form-control"
                  value={nome}
                  onChange={(evento) => setNome(evento.target.value)}
                />
              </div>
              <div className="mb-2">
                <label htmlFor="inspetorTurno" className="form-label rotulo">
                  Turno
                </label>
                <select
                  id="inspetorTurno"
                  className="form-select"
                  value={turno}
                  onChange={(evento) => setTurno(evento.target.value as Turno)}
                >
                  {TURNOS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="inspetorSituacao" className="form-label rotulo">
                  Situação
                </label>
                <select
                  id="inspetorSituacao"
                  className="form-select"
                  value={situacao}
                  onChange={(evento) => setSituacao(evento.target.value as Situacao)}
                >
                  {SITUACOES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Adicionar inspetor
              </button>
            </div>
          </form>
        </div>

        <div className="col-12 col-lg-8">
          <div className="card h-100">
            <div className="card-body">
              <h2 className="h6">Inspetores cadastrados</h2>

              {inspetores.length === 0 && (
                <EstadoVazio
                  titulo="Nenhum inspetor"
                  texto="Use o formulário ao lado para adicionar um inspetor."
                />
              )}

              {inspetores.length > 0 && (
                <div className="table-responsive">
                  <table className="table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Turno</th>
                        <th>Situação</th>
                        <th className="text-end">Ação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inspetores.map((inspetor) => (
                        <tr key={inspetor.id}>
                          <td className="fw-semibold">{inspetor.nome}</td>
                          <td>{inspetor.turno}</td>
                          <td>
                            <span className={`badge ${CLASSE_SITUACAO[inspetor.situacao]}`}>
                              {inspetor.situacao}
                            </span>
                          </td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm d-inline-flex align-items-center"
                              aria-label={`Demitir ${inspetor.nome}`}
                              title="Demitir"
                              onClick={() => aoExcluir(inspetor)}
                            >
                              <Trash2 size={18} aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
