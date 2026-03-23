import React, { useState, useEffect} from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function Estatisticas({ alunos }) {
  // Calcula a média, maior e menor notas da turma
  const mediaGeral =
    alunos.reduce((acc, a) => acc + a.media, 0) / alunos.length || 0;
  const maiorMedia = alunos.length
    ? Math.max(...alunos.map((a) => a.media))
    : 0;
  const menorMedia = alunos.length
    ? Math.min(...alunos.map((a) => a.media))
    : 0;

const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Formata os dados para o gráfico
  const dadosGrafico = alunos.map((aluno) => ({
    nome: aluno.nome,
    media: aluno.media,
    status:
      aluno.media >= 7
        ? "Aprovado"
        : aluno.media >= 5
        ? "Recuperação"
        : "Reprovado",
  }));

  // Função para definir cor por status
  const corPorStatus = (status) => {
    switch (status) {
      case "Aprovado":
        return "#22c55e"; // verde
      case "Recuperação":
        return "#eab308"; // amarelo
      case "Reprovado":
        return "#ef4444"; // vermelho
      default:
        return "#8884d8"; // cinza padrão
    }
  };

  return (
    <div className="mt-8 px-4 md:px-10 mb-6">
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <h3 className="text-lg font-bold mb-4">📊 Estatísticas da Turma</h3>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 bg-slate-100 rounded-xl p-3 text-center">
            <p className="text-sm text-gray-500">Média da turma</p>
            <p className="text-xl font-bold">{mediaGeral.toFixed(2)}</p>
          </div>
          <div className="flex-1 bg-slate-100 rounded-xl p-3 text-center">
            <p className="text-sm text-gray-500">Maior média</p>
            <p className="text-xl font-bold">{maiorMedia.toFixed(2)}</p>
          </div>
          <div className="flex-1 bg-slate-100 rounded-xl p-3 text-center">
            <p className="text-sm text-gray-500">Menor média</p>
            <p className="text-xl font-bold">{menorMedia.toFixed(2)}</p>
          </div>
        </div>

        {/* Gráfico de barras */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={dadosGrafico}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="nome"
              tick={isMobile ? false : { fontSize: 12, dy: 10 }}
            />
            <YAxis />
            <Tooltip
              formatter={(value, name, props) => [
                value.toFixed(2),
                "Média",
              ]}
              labelFormatter={(label) => `Aluno: ${label}`}
            />
            <Bar
              dataKey="media"
              fill="#8884d8"
              label={{ position: "top", formatter: (val) => val.toFixed(2) }}
            >
              {dadosGrafico.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={corPorStatus(entry.status)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}