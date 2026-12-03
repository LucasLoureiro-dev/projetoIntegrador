import { formatarMoeda, formatarNumero } from "@/lib/formatos";

type PropriedadesExecutivo = {
  resultado: number;
  receita: number;
  custo: number;
  lucro: number;
  prejuizo: number;
  margem: number;
};

export function PainelExecutivo({
  resultado,
  receita,
  custo,
  lucro,
  prejuizo,
  margem,
}: PropriedadesExecutivo) {
  let classeNumero = "numero-gigante positivo";
  if (resultado < 0) {
    classeNumero = "numero-gigante negativo";
  }

  const somaLucroPrejuizo = lucro + prejuizo;
  let percentualLucro = 0;
  let percentualPrejuizo = 0;
  if (somaLucroPrejuizo > 0) {
    percentualLucro = (lucro / somaLucroPrejuizo) * 100;
    percentualPrejuizo = (prejuizo / somaLucroPrejuizo) * 100;
  }

  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column gap-3">
        <div>
          <p className="rotulo mb-1">Resultado líquido estimado</p>
          <p className={`${classeNumero} mb-0`}>{formatarMoeda(resultado)}</p>
          <p className="small text-secondary mb-0">Margem de {formatarNumero(margem, 1)}%</p>
        </div>

        <div className="row g-2">
          <div className="col-6">
            <p className="rotulo mb-0">Receita</p>
            <p className="fw-semibold mb-0">{formatarMoeda(receita)}</p>
          </div>
          <div className="col-6">
            <p className="rotulo mb-0">Custo</p>
            <p className="fw-semibold mb-0">{formatarMoeda(custo)}</p>
          </div>
          <div className="col-6">
            <p className="rotulo mb-0">Lucro esperado</p>
            <p className="fw-semibold text-success mb-0">{formatarMoeda(lucro)}</p>
          </div>
          <div className="col-6">
            <p className="rotulo mb-0">Prejuízo esperado</p>
            <p className="fw-semibold text-danger mb-0">{formatarMoeda(prejuizo)}</p>
          </div>
        </div>

        <div className="mt-auto">
          <div className="progress-stacked" style={{ height: "0.6rem" }}>
            <div className="progress" style={{ width: `${percentualLucro}%` }}>
              <div className="progress-bar bg-success" />
            </div>
            <div className="progress" style={{ width: `${percentualPrejuizo}%` }}>
              <div className="progress-bar bg-danger" />
            </div>
          </div>
          <p className="small text-secondary mb-0 mt-1">Participação de lucro e prejuízo</p>
        </div>
      </div>
    </div>
  );
}
