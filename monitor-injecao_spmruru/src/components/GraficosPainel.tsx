import type { ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { LIMITES } from "@/lib/alertas";
import type { Indicadores, PontoDia, ResumoMaquina } from "@/lib/dados";
import type { FinanceiroMaquina, PontoFinanceiro } from "@/lib/financeiro";
import { formatarDia, formatarMoeda } from "@/lib/formatos";

type PropriedadesSerieDia = {
  pontos: PontoDia[];
  aoSelecionarDia: (dia: string) => void;
};

function criarAoClicar(aoSelecionarDia: (dia: string) => void) {
  return (estado: { activeLabel?: string | undefined } | null | undefined) => {
    if (estado && estado.activeLabel) {
      aoSelecionarDia(estado.activeLabel);
    }
  };
}

function rotuloDoTooltip(rotulo: unknown): string {
  return formatarDia(String(rotulo));
}

function CardGrafico({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="card h-100">
      <div className="card-body">
        <h3 className="h5 mb-3">{titulo}</h3>
        <div className="grafico-sm">
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function GraficoTemperaturas({ pontos, aoSelecionarDia }: PropriedadesSerieDia) {
  return (
    <CardGrafico titulo="Temperaturas por dia (°C) · clique em um ponto para filtrar o dia">
      <LineChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis domain={["auto", "auto"]} />
        <Tooltip labelFormatter={rotuloDoTooltip} />
        <Legend />
        <ReferenceLine
          y={LIMITES.temperaturaCilindroAtencao}
          stroke="var(--alerta)"
          strokeDasharray="4 4"
        />
        <Line
          type="monotone"
          dataKey="temperaturaCilindro"
          name="Cilindro"
          stroke="var(--chart-2)"
          strokeWidth={3}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="temperaturaMolde"
          name="Molde"
          stroke="var(--chart-1)"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </CardGrafico>
  );
}

export function GraficoPressao({ pontos, aoSelecionarDia }: PropriedadesSerieDia) {
  return (
    <CardGrafico titulo="Pressão de injeção média (bar)">
      <AreaChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis domain={["auto", "auto"]} />
        <Tooltip labelFormatter={rotuloDoTooltip} />
        <ReferenceLine y={LIMITES.pressaoAtencao} stroke="var(--alerta)" strokeDasharray="4 4" />
        <Area
          type="monotone"
          dataKey="pressao"
          name="Pressão"
          stroke="var(--chart-1)"
          fill="var(--chart-1)"
          fillOpacity={0.25}
        />
      </AreaChart>
    </CardGrafico>
  );
}

export function GraficoDesperdicio({ pontos, aoSelecionarDia }: PropriedadesSerieDia) {
  return (
    <CardGrafico titulo="Desperdício médio por dia (%)">
      <LineChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis domain={[0, "auto"]} />
        <Tooltip labelFormatter={rotuloDoTooltip} />
        <ReferenceLine
          y={LIMITES.desperdicioAtencao}
          stroke="var(--alerta)"
          strokeDasharray="4 4"
        />
        <Line
          type="monotone"
          dataKey="desperdicio"
          name="Desperdício %"
          stroke="var(--chart-4)"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </CardGrafico>
  );
}

export function GraficoQualidade({ indicadores }: { indicadores: Indicadores }) {
  const dados = [
    { nome: "Aprovadas", valor: indicadores.aprovadas, cor: "var(--chart-3)" },
    { nome: "Reprovadas", valor: indicadores.reprovadas, cor: "var(--chart-4)" },
  ];

  return (
    <CardGrafico titulo="Resultado das inspeções">
      <PieChart>
        <Tooltip />
        <Legend />
        <Pie data={dados} dataKey="valor" nameKey="nome" innerRadius={70} outerRadius={120} paddingAngle={2} label>
          {dados.map((item) => (
            <Cell key={item.nome} fill={item.cor} />
          ))}
        </Pie>
      </PieChart>
    </CardGrafico>
  );
}

export function GraficoMateriaPrima({ pontos, aoSelecionarDia }: PropriedadesSerieDia) {
  return (
    <CardGrafico titulo="Matéria-prima por dia (kg)">
      <BarChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis />
        <Tooltip labelFormatter={rotuloDoTooltip} />
        <Bar dataKey="materiaPrima" name="Matéria-prima" fill="var(--chart-5)" />
      </BarChart>
    </CardGrafico>
  );
}

export function GraficoEnergiaPorMaquina({ resumos }: { resumos: ResumoMaquina[] }) {
  return (
    <CardGrafico titulo="Energia por máquina (kWh)">
      <BarChart data={resumos}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="nomeMaquina" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="energiaTotal" name="Energia" fill="var(--chart-2)" />
      </BarChart>
    </CardGrafico>
  );
}

export function GraficoReprovacaoPorMaquina({ resumos }: { resumos: ResumoMaquina[] }) {
  return (
    <CardGrafico titulo="Taxa de reprovação por máquina (%)">
      <BarChart data={resumos} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis type="category" dataKey="nomeMaquina" width={90} />
        <Tooltip />
        <Bar dataKey="taxaReprovacao" name="Reprovação %" fill="var(--chart-4)" />
      </BarChart>
    </CardGrafico>
  );
}

function formatarValorMoeda(valor: unknown): string {
  return formatarMoeda(Number(valor));
}

export function GraficoProducaoTempo({
  pontos,
  aoSelecionarDia,
}: {
  pontos: PontoFinanceiro[];
  aoSelecionarDia: (dia: string) => void;
}) {
  return (
    <CardGrafico titulo="Produção ao longo do tempo (peças estimadas)">
      <AreaChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis />
        <Tooltip labelFormatter={rotuloDoTooltip} />
        <Legend />
        <Area
          type="monotone"
          dataKey="pecasBoas"
          name="Peças boas"
          stackId="pecas"
          stroke="var(--chart-3)"
          fill="var(--chart-3)"
          fillOpacity={0.45}
        />
        <Area
          type="monotone"
          dataKey="pecasRefugo"
          name="Refugo"
          stackId="pecas"
          stroke="var(--chart-4)"
          fill="var(--chart-4)"
          fillOpacity={0.55}
        />
      </AreaChart>
    </CardGrafico>
  );
}

export function GraficoLucroPrejuizo({
  pontos,
  aoSelecionarDia,
}: {
  pontos: PontoFinanceiro[];
  aoSelecionarDia: (dia: string) => void;
}) {
  return (
    <CardGrafico titulo="Lucro e prejuízo esperados por dia (estimativa)">
      <ComposedChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis />
        <Tooltip labelFormatter={rotuloDoTooltip} formatter={formatarValorMoeda} />
        <Legend />
        <ReferenceLine y={0} stroke="var(--muted-foreground)" />
        <Bar dataKey="lucro" name="Lucro esperado" fill="var(--chart-3)" />
        <Bar dataKey="prejuizo" name="Prejuízo esperado" fill="var(--chart-4)" />
        <Line
          type="monotone"
          dataKey="resultadoAcumulado"
          name="Resultado acumulado"
          stroke="var(--chart-1)"
          strokeWidth={3}
          dot={false}
        />
      </ComposedChart>
    </CardGrafico>
  );
}

export function GraficoReceitaCusto({
  pontos,
  aoSelecionarDia,
}: {
  pontos: PontoFinanceiro[];
  aoSelecionarDia: (dia: string) => void;
}) {
  return (
    <CardGrafico titulo="Receita e custo estimados por dia">
      <LineChart data={pontos} onClick={criarAoClicar(aoSelecionarDia)}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="dia" tickFormatter={formatarDia} />
        <YAxis />
        <Tooltip labelFormatter={rotuloDoTooltip} formatter={formatarValorMoeda} />
        <Legend />
        <Line
          type="monotone"
          dataKey="receita"
          name="Receita"
          stroke="var(--chart-3)"
          strokeWidth={3}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="custo"
          name="Custo"
          stroke="var(--chart-2)"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </CardGrafico>
  );
}

export function GraficoResultadoPorMaquina({ resumos }: { resumos: FinanceiroMaquina[] }) {
  return (
    <CardGrafico titulo="Lucro e prejuízo esperados por máquina">
      <BarChart data={resumos}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="nomeMaquina" />
        <YAxis />
        <Tooltip formatter={formatarValorMoeda} />
        <Legend />
        <Bar dataKey="lucro" name="Lucro esperado" fill="var(--chart-3)" />
        <Bar dataKey="prejuizo" name="Prejuízo esperado" fill="var(--chart-4)" />
      </BarChart>
    </CardGrafico>
  );
}
