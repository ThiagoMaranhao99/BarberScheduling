import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function Barbeiro() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [dataFiltro, setDataFiltro] = useState("");

 
  const carregarAgendamentos = async () => {
    try {
      const resposta = await fetch(`${API_URL}/agendamentos`);
      if (!resposta.ok) throw new Error("Erro ao carregar agendamentos");

      const dados = await resposta.json();
      setAgendamentos(dados);
    } catch (error) {
      console.error("Erro ao carregar agendamentos:", error);
    }
  };

  
  const filtrarPorData = async () => {
    if (!dataFiltro) return carregarAgendamentos();

    try {
      const resposta = await fetch(
        `${API_URL}/agendamentos/ocupados?data=${dataFiltro}`
      );
      if (!resposta.ok) throw new Error("Erro ao filtrar");

      const dados = await resposta.json();
      setAgendamentos(dados);
    } catch (error) {
      console.error("Erro ao filtrar agendamentos:", error);
    }
  };

  
  const cancelarAgendamento = async (id) => {
    const confirmar = window.confirm(
      "Deseja realmente cancelar este agendamento?"
    );
    if (!confirmar) return;

    try {
      const resposta = await fetch(`${API_URL}/agendamentos/${id}`, {
        method: "DELETE",
      });

      if (!resposta.ok) {
        alert("Erro ao cancelar!");
        return;
      }

      alert("Agendamento cancelado!");

      
      if (dataFiltro) filtrarPorData();
      else carregarAgendamentos();
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor!");
    }
  };

  useEffect(() => {
    carregarAgendamentos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-600">
        Painel do Barbeiro
      </h1>

   
      <div className="flex justify-center mb-6 gap-3">
        <input
          type="date"
          className="p-2 border rounded text-black"
          value={dataFiltro}
          onChange={(e) => setDataFiltro(e.target.value)}
        />
        <button
          onClick={filtrarPorData}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Filtrar
        </button>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        {agendamentos.length === 0 && (
          <p className="text-center text-gray-500">
            Nenhum agendamento encontrado
          </p>
        )}

        {agendamentos.map((ag) => (
          <div
            key={ag.id}
            className="border p-4 rounded mb-4 flex justify-between items-center text-black"
          >
            <div>
              <p>
                <strong>Cliente:</strong> {ag.nomeCliente}
              </p>
              <p>
                <strong>Serviço:</strong> {ag.servico}
              </p>
              <p>
                <strong>Data:</strong> {ag.dataHora.split("T")[0]}
              </p>
              <p>
                <strong>Hora:</strong> {ag.dataHora.split("T")[1].substring(0, 5)}
              </p>
              <p>
                <strong>Observação:</strong> {ag.observacao || "Nenhuma"}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span
                className={`px-3 py-1 rounded text-white ${
                  ag.status === "AGENDADO" ? "bg-green-600" : "bg-red-500"
                }`}
              >
                {ag.status}
              </span>

              {ag.status === "AGENDADO" && (
                <button
                  onClick={() => cancelarAgendamento(ag.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
