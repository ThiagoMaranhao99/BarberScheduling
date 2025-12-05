import { useState } from "react";

export default function Navbar({ onAccessBarbeiro }) {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [senha, setSenha] = useState("");

  const senhaCorreta = "1234"; 

  const verificarSenha = () => {
    if (senha === senhaCorreta) {
      onAccessBarbeiro();
    } else {
      alert("Senha incorreta!");
    }
  };

  return (
    <>
    
      <div className="w-full bg-blue-600 text-white py-4 px-6 flex justify-between items-center shadow-lg">
        
      
        <div className="flex gap-4 text-xl">
          <a href="https://instagram.com" target="_blank" className="hover:text-gray-200">📸</a>
          <a href="https://wa.me/5585988888888" target="_blank" className="hover:text-gray-200">💬</a>
        </div>

        
        <button
          onClick={() => setMostrarSenha(true)}
          className="text-lg font-semibold hover:underline"
        >
          Portal do Barbeiro
        </button>
      </div>

      
      {mostrarSenha && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
            <h2 className="text-xl font-semibold mb-4 text-blue-600">
              Acesso do Barbeiro
            </h2>

            <input
              type="password"
              placeholder="Digite a senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="border border-black p-2 w-full rounded mb-4 text-black"
            />

            <div className="flex justify-between">
              <button
                onClick={verificarSenha}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Entrar
              </button>

              <button
                onClick={() => setMostrarSenha(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
