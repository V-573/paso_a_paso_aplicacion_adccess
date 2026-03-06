import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./assets/css/reset.css";  
import "./assets/css/variables.css";  
import MainLayout from "./layouts/MainLayout/MainLayout.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Login from "./pages/Login/Login.jsx";



function App() {
  // Función sencilla para verificar si hay un token (puedes mejorarla luego con Context)
  const isAuthenticated = () => !!localStorage.getItem("token");

  return (
    <Router>
        <Routes>

          {/* RUTAS PÚBLICAS */}
          <Route path="/login" element={<Login />} />

          {/* RUTAS PRIVADAS (Solo si hay token) y todas comparten el MainLayout*/}
          <Route element={isAuthenticated ? <MainLayout/> : <Navigate to="/login"/>}>
                         <Route   path="/dashboard" element={<Dashboard /> } />
          </Route>

          {/* Redirección por defecto */}
          <Route path="*" element={<Navigate to="/login" />} />


        </Routes>
    </Router>
  );
}

export default App;