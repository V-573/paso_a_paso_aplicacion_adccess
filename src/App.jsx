import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./assets/css/reset.css";  
import "./assets/css/variables.css";  
import MainLayout from "./layouts/MainLayout/MainLayout.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Login from "./pages/Login/Login.jsx";
import Usuarios from "./components/Usuarios/Usuarios.jsx";
import RegistrarUsuario from "./pages/RegistrarUsuario/RegistarUsuario.jsx";
import EditarPerfilUsuario from "./components/EditarUsuario/EditarPerfilUsuario.jsx";



function App() {
  // Función sencilla para verificar si hay un token (puedes mejorarla luego con Context)
  const isAuthenticated = () => !!localStorage.getItem("token");

  return (
    <Router>
        <Routes>

          {/* RUTAS PÚBLICAS */}
          <Route path="/login" element={<Login />} />

          {/* RUTAS PRIVADAS (Solo si hay token) y todas comparten el MainLayout*/}
          <Route element={isAuthenticated() ? <MainLayout/> : <Navigate to="/login"/>}>
                        <Route path="/dashboard" element={<Dashboard /> } />
                        <Route path="/usuarios" element={<Usuarios />} />
                        <Route path="/registrar-usuario/:id?" element={<RegistrarUsuario />} />
                        <Route path="/usuarios/nuevo" element={<RegistrarUsuario />} />
                        <Route path="/usuario/:id" element={<EditarPerfilUsuario/>} />




          </Route>

           

          {/* Redirección por defecto */}
          <Route path="*" element={<Navigate to="/login" />} />
          
        </Routes>
        
    </Router>
  );
}

export default App;