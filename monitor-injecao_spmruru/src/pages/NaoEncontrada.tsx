import { Link } from "react-router-dom";

export default function NaoEncontrada() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center px-3">
      <div className="text-center" style={{ maxWidth: "28rem" }}>
        <h1 className="display-1 fw-bold">404</h1>
        <h2 className="h5 mt-3">Página não encontrada</h2>
        <p className="mt-2 small text-secondary">
          A página que você procura não existe ou foi movida.
        </p>
        <Link to="/painel" className="btn btn-primary mt-3">
          Ir para o painel
        </Link>
      </div>
    </div>
  );
}
