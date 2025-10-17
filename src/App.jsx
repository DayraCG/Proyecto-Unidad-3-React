import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";  
import Home from "./pages/Home";
import SobreNosotras from "./pages/SobreNosotras";
import Contacto from "./pages/Contacto";
import Portafolio from "./pages/Portafolio";
import Habilidades from "./pages/Habilidades";
import TestPerfil from "./pages/TestPerfil";
import "./App.css"; 
import ProyectoDetalle from "./pages/ProyectoDetalle";



function App() {
  return (
    <Router>
      {/* Navbar visible en todas las páginas */}
      <Navbar />

      {/* Contenido que cambia según la ruta */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-nosotras" element={<SobreNosotras />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/habilidades" element={<Habilidades />} />
        <Route path="/test-de-perfil" element={<TestPerfil />} />
        <Route path="/proyecto/:id" element={<ProyectoDetalle />} />
       
        
      </Routes>
    </Router>
  );
}

export default App;