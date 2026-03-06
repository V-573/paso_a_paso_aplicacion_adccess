import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import styles from './MainLayout.module.css'




const MainLayout = () => {
    return (
        <div className={styles.layoutContainer} >
            {/* El Sidebar estará presente en todas las rutas privadas */}
            <Sidebar />

            {/* El contenido principal que cambiará según la ruta */}
            <main className={styles.mainLayout}>
                <div className={styles.containerFluid}>
                    <Outlet /> 
                </div>
            </main>
        </div>
    );
};

export default MainLayout;