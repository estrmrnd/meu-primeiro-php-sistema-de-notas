import { useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Edit } from "lucide-react";

export default function AlunosList({ alunos, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [novoNome, setNovoNome] = useState("");
  const [novasNotas, setNovasNotas] = useState([]);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    // pega a largura de um card (250px + gap 16px)
    const cardWidth = 250 + 16;

    let newScrollLeft =
      direction === "left"
        ? container.scrollLeft - cardWidth
        : container.scrollLeft + cardWidth;

    // garante que não ultrapasse os limites
    if (newScrollLeft < 0) newScrollLeft = 0;
    if (newScrollLeft > container.scrollWidth - container.clientWidth)
      newScrollLeft = container.scrollWidth - container.clientWidth;

    container.scrollTo({ left: newScrollLeft, behavior: "smooth" });
  };

  const iniciarEdicao = (aluno) => {
    setEditingId(aluno.id);
    setNovoNome(aluno.nome);
    setNovasNotas([...aluno.notas]);
  };

  const atualizarNota = (index, valor) => {
    const arr = [...novasNotas];
    arr[index] = valor === "" ? "" : parseFloat(valor);
    setNovasNotas(arr);
  };

  const adicionarNota = () => setNovasNotas([...novasNotas, ""]);

  const salvarEdicao = () => {
    const notasValidas = novasNotas.filter((n) => n !== "" && !isNaN(n));
    if (!novoNome || notasValidas.length === 0) {
      alert("Preencha o nome e pelo menos uma nota!");
      return;
    }
    onEdit(editingId, novoNome, notasValidas);
    setEditingId(null);
  };

  const cancelarEdicao = () => setEditingId(null);

  return (
    <div className="relative w-full">
      <h2 className="text-xl font-bold mb-4">Alunos</h2>

      <div className="relative">
        {/* Botão Esquerda */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur rounded-full p-2 shadow hover:bg-white flex items-center justify-center"
        >
          <ChevronLeft />
        </button>

        {/* Carrossel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory px-4 md:px-10"
        >
          {alunos.map((aluno) => (
            <div
              key={aluno.id}
              className="min-w-[250px] max-w-[250px] snap-start transition-transform hover:scale-105"
            >
              <Card>
                <CardHeader>
                  {editingId === aluno.id ? (
                    <input
                      type="text"
                      value={novoNome}
                      onChange={(e) => setNovoNome(e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    <CardTitle>{aluno.nome}</CardTitle>
                  )}
                  {editingId === aluno.id ? null : (
                    <CardDescription>
                      Média: {aluno.media.toFixed(2)}
                    </CardDescription>
                  )}
                </CardHeader>

                <CardContent>
                  {editingId === aluno.id ? (
                    <div className="space-y-2">
                      {novasNotas.map((n, i) => (
                        <input
                          key={i}
                          type="number"
                          step="0.1"
                          min="0"
                          max="10"
                          value={n}
                          onChange={(e) => atualizarNota(i, e.target.value)}
                          className="w-full p-2 border rounded"
                        />
                      ))}
                      <button
                        type="button"
                        onClick={adicionarNota}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        + Adicionar nota
                      </button>
                    </div>
                  ) : (
                    <p
                      className={`font-semibold ${
                        aluno.media >= 7
                          ? "text-green-600"
                          : aluno.media >= 5
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {aluno.media >= 7
                        ? "Aprovado"
                        : aluno.media >= 5
                        ? "Recuperação"
                        : "Reprovado"}
                    </p>
                  )}
                </CardContent>

                <CardFooter>
                  {editingId === aluno.id ? (
                    <>
                      <button
                        onClick={salvarEdicao}
                        className="bg-green-600 text-white p-2 rounded mr-2 text-sm"
                      >
                        Salvar
                      </button>
                      <button
                        onClick={cancelarEdicao}
                        className="bg-gray-400 text-white p-2 rounded text-sm"
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <div className="flex justify-between w-full">
                      <button
                        onClick={() => iniciarEdicao(aluno)}
                        className="text-blue-500 hover:text-blue-700 text-sm flex items-center gap-1"
                      >
                        <Edit size={16} /> Editar
                      </button>
                      <button
                        onClick={() => onDelete(aluno.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        Deletar
                      </button>
                    </div>
                  )}
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>

        {/* Botão Direita */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur rounded-full p-2 shadow hover:bg-white flex items-center justify-center"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}