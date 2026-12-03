import { Inbox } from "lucide-react";

export function Carregando() {
  return (
    <div className="text-center text-secondary py-5" aria-busy="true" aria-live="polite">
      <div className="spinner-border" role="status" aria-hidden="true" />
      <p className="mt-3 mb-0">Carregando dados da API…</p>
    </div>
  );
}

export function EstadoVazio({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="text-center text-secondary py-5">
      <Inbox size={32} aria-hidden="true" />
      <p className="fw-semibold mt-2 mb-0">{titulo}</p>
      <p className="small mb-0">{texto}</p>
    </div>
  );
}

export function ErroCarregamento({
  mensagem,
  aoTentarNovamente,
}: {
  mensagem: string;
  aoTentarNovamente: () => void;
}) {
  return (
    <div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2">
      <span>{mensagem}</span>
      <button type="button" className="btn btn-sm btn-outline-danger" onClick={aoTentarNovamente}>
        Tentar novamente
      </button>
    </div>
  );
}
