import React from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("usuario"));

  const renderContent = () => {
    if (!user) return <p>Cargando...</p>;

    switch (user.rol) {
      case "admin":
        return <h2>Panel de Control: ADMINISTRADOR</h2>;
      case "conserje":
        return <h2>Panel de Control: VIGILANTE / CONSERJE</h2>;
      case "propietario":
        return <h2>Panel de Control: PROPIETARIO</h2>;
      default:
        return <h2>Bienvenido Usuario</h2>;
    }
  };

  return (
   
          <div >
                <h1>Dashboard General</h1>
                <div className={styles.contentBox}>
                  {renderContent()}
                </div>
          </div>
   
  );
};

export default Dashboard;