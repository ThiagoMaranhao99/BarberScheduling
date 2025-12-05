import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./NavBar.jsx";
import Agendamento from "./Agendamento.jsx";
import Barbeiro from "./Barbeiro.jsx";

export default function App() {
  const navigate = useNavigate();

  
  const acessarPortalBarbeiro = () => {
    navigate("/barbeiro");
  };

  return (
    <>
      
      <Navbar onAccessBarbeiro={acessarPortalBarbeiro} />

      
      <Routes>
        <Route path="/" element={<Agendamento />} />
        <Route path="/barbeiro" element={<Barbeiro />} />
      </Routes>
    </>
  );
}
