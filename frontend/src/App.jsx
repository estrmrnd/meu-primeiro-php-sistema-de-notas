import { useEffect, useState } from "react";
import AlunosList from "./components/AlunosList";
import Estatisticas from "./components/Estatisticas";

export default function App() {
  const [alunos, setAlunos] = useState([]);
  const [nome, setNome] = useState("");
  const [notas, setNotas] = useState([0]);
  const [loading, setLoading] = useState(false);

  const backendUrl = "http://localhost:8000/api.php";

  // Adicionar nota no form
  const adicionarNota = () => setNotas([...notas, 0]);

  // Atualizar nota individual
  const atualizarNota = (index, valor) => {
    const novasNotas = [...notas];
    novasNotas[index] = valor === "" ? "" : parseFloat(valor);
    setNotas(novasNotas);
  };

  // GET - Buscar alunos ao carregar
  useEffect(() => {
    fetch(backendUrl)
      .then(res => res.json())
      .then(data => setAlunos(data))
      .catch(err => console.error("Erro ao carregar alunos:", err));
  }, []);

  // POST - Adicionar aluno
  const adicionarAluno = async (e) => {
    e.preventDefault();

    const notasValidas = notas.filter(n => n !== "" && !isNaN(n));
    if (!nome || notasValidas.length === 0) {
      alert("Preencha o nome e pelo menos uma nota!");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, notas: notasValidas }),
      });

      const data = await res.json();
      setAlunos(data);
      setNome("");
      setNotas([0]);
    } catch (err) {
      console.error("Erro ao adicionar aluno:", err);
    } finally {
      setLoading(false);
    }
  };

  // DELETE - Deletar aluno
  const deletarAluno = async (id) => {
    try {
      const res = await fetch(backendUrl, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      setAlunos(data);
    } catch (err) {
      console.error("Erro ao deletar aluno:", err);
    }
  };

  // PUT - Editar aluno
  const editarAluno = async (id, novoNome, novasNotas) => {
    try {
      const res = await fetch(backendUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, nome: novoNome, notas: novasNotas }),
      });
      const data = await res.json();
      setAlunos(data);
    } catch (err) {
      console.error("Erro ao editar aluno:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-16">
        <h1 className="text-3xl font-bold m-6 text-center">
          🎓 Sistema de Notas
        </h1>

        <form onSubmit={adicionarAluno} className="mb-6 space-y-3">
          <input
            type="text"
            placeholder="Nome do aluno"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="space-y-2">
            <label className="font-semibold">Notas</label>

            {notas.map((nota, i) => (
              <input
                key={i}
                type="number"
                step="0.1"
                min="0"
                max="10"
                placeholder={`Nota ${i + 1}`}
                value={nota}
                onChange={(e) => atualizarNota(i, e.target.value)}
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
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

          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 rounded-xl font-semibold transition
              ${loading 
                ? "bg-gray-400 cursor-not-allowed" 
                : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
          >
            {loading ? "⏳ Salvando..." : "Adicionar aluno"}
          </button>
        </form>

        <AlunosList
          alunos={alunos}
          onDelete={deletarAluno}
          onEdit={editarAluno}
        />
        <Estatisticas alunos={alunos} />
      </div>
    </div>
  );
}