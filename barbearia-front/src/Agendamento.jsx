import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./calendar.css";


const API_URL = import.meta.env.VITE_API_URL; 

const servicos = [
  { id: 1, nome: "Corte", preco: 30 },
  { id: 2, nome: "Barba", preco: 20 },
  { id: 3, nome: "Corte + Barba", preco: 45 },
];

const horarios = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

export default function Agendamento() {
  const [nomeCliente, setNomeCliente] = useState("");
  const [data, setData] = useState(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);
  const [servicoSelecionado, setServicoSelecionado] = useState(null);
  const [horariosOcupados, setHorariosOcupados] = useState([]);
  const [observacao, setObservacao] = useState("");

  const buscarHorariosOcupados = async (dataSelecionada) => {
    if (!API_URL) {
      console.error("Erro!");
      return;
    }

    const dataFormatada = dataSelecionada.toISOString().split("T")[0];

    try {
      const resposta = await fetch(
        `${API_URL}/agendamentos/ocupados?data=${dataFormatada}`
      );

      if (!resposta.ok) throw new Error("Erro ao carregar horários");

      const dados = await resposta.json();

      const ocupados = dados.map((ag) =>
        ag.dataHora.split("T")[1].substring(0, 5)
      );

      setHorariosOcupados(ocupados);
    } catch (error) {
      console.error("Erro ao buscar horários ocupados:", error);
    }
  };

  const confirmarAgendamento = async () => {
    if (!nomeCliente) {
      alert("Digite seu nome antes de confirmar!");
      return;
    }

    if (!data || !horarioSelecionado) {
      alert("Selecione uma data e horário.");
      return;
    }

    if (!API_URL) {
      alert("Erro interno: API não configurada.");
      return;
    }

    const dataFormatada = `${data
      .toISOString()
      .split("T")[0]}T${horarioSelecionado}:00`;

    const body = {
      nomeCliente,
      servico: servicoSelecionado.nome,
      dataHora: dataFormatada,
      observacao,
    };

    try {
      const resposta = await fetch(`${API_URL}/agendamentos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!resposta.ok) {
        alert("Erro ao agendar!");
        return;
      }

      alert("Agendamento realizado com sucesso!");

      setNomeCliente("");
      setData(null);
      setHorarioSelecionado(null);
      setServicoSelecionado(null);
      setObservacao("");
    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor!");
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center p-10">
      <h1 className="text-4xl font-bold text-blue-600 mb-10">
        Agendamento Barbearia
      </h1>

      <input
        type="text"
        placeholder="Digite seu nome"
        value={nomeCliente}
        onChange={(e) => setNomeCliente(e.target.value)}
        className="border border-gray-300 p-3 rounded-xl w-80 mb-6 text-center"
      />

      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <Calendar
            onChange={(value) => {
              setData(value);
              setHorarioSelecionado(null);
              setServicoSelecionado(null);
              buscarHorariosOcupados(value);
            }}
            value={data}
            className="text-black"
          />
        </div>

        <div className="flex flex-col gap-6 w-full max-w-md text-center">
          {data && (
            <div>
              <h2 className="text-xl font-semibold text-blue-600 mb-3">
                Escolha o Horário
              </h2>

              <div className="grid grid-cols-3 gap-3 justify-center">
                {horarios.map((h) => (
                  <button
                    key={h}
                    disabled={horariosOcupados.includes(h)}
                    onClick={() => setHorarioSelecionado(h)}
                    className={`p-3 rounded-xl border transition font-medium
                      ${
                        horariosOcupados.includes(h)
                          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                          : horarioSelecionado === h
                          ? "bg-blue-600 text-white border-blue-700"
                          : "bg-white border-gray-300 hover:bg-blue-200"
                      }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}

          {horarioSelecionado && (
            <div>
              <h2 className="text-xl font-semibold text-blue-600 mb-3">
                Escolha o Serviço
              </h2>

              <div className="flex flex-col gap-3">
                {servicos.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setServicoSelecionado(s)}
                    className={`p-3 rounded-xl border transition font-medium
                      ${
                        servicoSelecionado?.id === s.id
                          ? "bg-blue-600 text-white border-blue-700"
                          : "bg-white border-gray-300 hover:bg-blue-200"
                      }`}
                  >
                    {s.nome} — R$ {s.preco}
                  </button>
                ))}
              </div>

              {servicoSelecionado && (
                <textarea
                  placeholder="Observação (opcional)"
                  className="border border-gray-300 p-3 rounded-xl w-80 mb-6 mt-4 text-center"
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                />
              )}
            </div>
          )}

          {servicoSelecionado && (
            <button
              onClick={confirmarAgendamento}
              className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-semibold mt-4 shadow"
            >
              Confirmar Agendamento
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
