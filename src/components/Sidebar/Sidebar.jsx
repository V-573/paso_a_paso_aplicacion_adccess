import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
// import "../assets/css/styleSidebar.css"
import styles from './Sidebar.module.css';



const Sidebar = () => {
    const navigate = useNavigate();
    
    // Obtenemos el usuario para saber su rol
    const userRaw = localStorage.getItem('usuario');
    const user = userRaw ? JSON.parse(userRaw) : null;
    const rol = user?.rol?.toLowerCase().trim();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        navigate('/login');
    };

    // Definición de rutas y quién puede verlas
    const menuItems = [
        { path: '/dashboard', label: 'Inicio', roles: ['admin', 'propietario', 'conserje'] },
        { path: '/usuarios', label: 'Gestión Usuarios', roles: ['admin'] },
        { path: '/visitantes', label: 'Visitantes', roles: ['admin', 'conserje'] },
        { path: '/minuta', label: 'Libro de Minuta', roles: ['admin', 'conserje'] },
    ];

    // FILTRO DINÁMICO: Si el rol del usuario no está en la lista, el link ni siquiera aparece
    const linksVisibles = menuItems.filter(item => item.roles.includes(rol));

    return (
        <aside className={styles.panel}>
            <h1 className={styles.titulo} >AD-CCESS</h1>
            
            <nav className={styles.menuLista}>
                {linksVisibles.map((item) => (
                    <NavLink 
                        key={item.path}
                        to={item.path} 
                        className={({ isActive }) => isActive ? `${styles.enlace} ${styles.activo}` : styles.enlace}
                    >
                        <span className={styles.menuTexto}>{item.label}</span>
                    </NavLink>
                ))}

                <button onClick={handleLogout} className={`${styles.enlace} ${styles.salir}`}>
                    <span>Cerrar Sesión</span>
                </button>
            </nav>
        </aside>
    );
};

export default Sidebar;