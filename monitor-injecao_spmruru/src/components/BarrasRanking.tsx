import { EstadoVazio } from "./Estados";

export type ItemRanking = {
  rotulo: string;
  valor: number;
  texto: string;
  cor: string;
};

export function BarrasRanking({ titulo, itens }: { titulo: string; itens: ItemRanking[] }) {
  let maximo = 0;
  for (const item of itens) {
    if (Math.abs(item.valor) > maximo) {
      maximo = Math.abs(item.valor);
    }
  }

  return (
    <div className="card h-100">
      <div className="card-body">
        <h3 className="h6 mb-3">{titulo}</h3>
        {itens.length === 0 && <EstadoVazio titulo="Sem dados" texto="Nada para exibir." />}
        <div className="d-grid gap-3">
          {itens.map((item) => {
            let largura = 0;
            if (maximo > 0) {
              largura = (Math.abs(item.valor) / maximo) * 100;
            }
            return (
              <div key={item.rotulo}>
                <div className="d-flex justify-content-between small mb-1">
                  <span>{item.rotulo}</span>
                  <span className="fw-semibold">{item.texto}</span>
                </div>
                <div className="barra-ranking" style={{ color: item.cor }}>
                  <div style={{ width: `${largura}%`, background: item.cor }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
