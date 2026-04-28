import React from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./Dashboard.module.css";

const ResumenAdmin = () => (
  <section className="activity-section">
    <h2 className="section-title">Resumen General del Conjunto</h2>
    <div
      className="dashboard-grid"
      style={{ gridTemplateColumns: "1fr 1fr", gap: "20px" }}
    >
      <div className="noticia-card">
        <h3>Estado Global</h3>
        <p>
          Bienvenido al panel de control administrativo. Aquí podrás supervisar
          usuarios y minutas.
        </p>
      </div>
      <div className="noticia-card">
        <h3>Accesos Recientes</h3>
        <p>No hay alertas críticas el día de hoy.</p>
      </div>
    </div>
  </section>
);

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("usuario"));

  const renderContent = () => {
    if (!user) return <p>Cargando...</p>;

    if (user?.rol === "conserje") {
      return <h2>Panel de Control: VIGILANTE / CONSERJE</h2>;
    }

    // Si es PROPIETARIO, mostramos su dashboard fijo
    if (user?.rol === "propietario") {
      return <h2>Panel de Control: PROPIETARIO</h2>;
    }

    // Si es ADMIN, mostramos su resumen
    if (user?.rol === "admin") {
      <ResumenAdmin />;
    }
  };

  return (
    <div>
      <h1>Dashboard General</h1>
      <div className={styles.contentBox}>{renderContent()}</div>
    </div>
  );
};

export default Dashboard;
